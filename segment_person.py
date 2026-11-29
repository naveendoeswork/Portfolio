import os
import torch
import torchvision.transforms as T
from torchvision.models.segmentation import lraspp_mobilenet_v3_large, LRASPP_MobileNet_V3_Large_Weights
from PIL import Image, ImageFilter
import numpy as np
import cv2

input_path = '/home/naveen/.gemini/antigravity/brain/271707e6-44f4-4619-b148-7604989552ef/.user_uploaded/media_1795975972017_daa4f145.jpg'
output_public = '/home/naveen/Java/public/naveen_portrait.png'
output_assets = '/home/naveen/Java/src/assets/naveen_portrait.png'

os.makedirs('/home/naveen/Java/public', exist_ok=True)
os.makedirs('/home/naveen/Java/src/assets', exist_ok=True)

print("1. Loading image...")
orig_img = Image.open(input_path).convert('RGB')
w, h = orig_img.size
print(f"Original dimensions: {w}x{h}")

print("2. Loading LRASPP MobileNetV3 segmentation model...")
weights = LRASPP_MobileNet_V3_Large_Weights.DEFAULT
model = lraspp_mobilenet_v3_large(weights=weights).eval()

transforms = weights.transforms()
input_tensor = transforms(orig_img).unsqueeze(0)

print("3. Running neural inference...")
with torch.no_grad():
    output = model(input_tensor)['out'][0]

output_predictions = output.argmax(0).byte().cpu().numpy()

# Class 15 is 'person' in VOC/COCO
person_mask_raw = (output_predictions == 15).astype(np.uint8) * 255

print("4. Upscaling and refining alpha mask...")
# Resize mask back to original resolution
mask_resized = cv2.resize(person_mask_raw, (w, h), interpolation=cv2.INTER_LINEAR)

# Morphological clean up & edge feathering
kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
mask_clean = cv2.morphologyEx(mask_resized, cv2.MORPH_CLOSE, kernel)
mask_clean = cv2.GaussianBlur(mask_clean, (9, 9), 0)

# Combine original RGB with alpha mask
orig_np = np.array(orig_img)
rgba = np.dstack([orig_np, mask_clean])
cutout_img = Image.fromarray(rgba, 'RGBA')

# Find bounding box of person
bbox = cutout_img.getbbox()
if bbox:
    # Add margin
    min_x, min_y, max_x, max_y = bbox
    margin_x = int((max_x - min_x) * 0.05)
    margin_y = int((max_y - min_y) * 0.03)
    crop_x1 = max(0, min_x - margin_x)
    crop_y1 = max(0, min_y - margin_y)
    crop_x2 = min(w, max_x + margin_x)
    crop_y2 = min(h, max_y + margin_y)
    cutout_img = cutout_img.crop((crop_x1, crop_y1, crop_x2, crop_y2))

print("5. Saving transparent PNG...")
cutout_img.save(output_public, 'PNG')
cutout_img.save(output_assets, 'PNG')
print(f"Success! Saved to:\n  - {output_public}\n  - {output_assets}")
