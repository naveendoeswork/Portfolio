import os
from PIL import Image
from rembg import remove

input_path = '/home/naveen/.gemini/antigravity/brain/271707e6-44f4-4619-b148-7604989552ef/.user_uploaded/media_1795975972017_daa4f145.jpg'
output_public = '/home/naveen/Java/public/naveen_portrait.png'
output_assets = '/home/naveen/Java/src/assets/naveen_portrait.png'

os.makedirs('/home/naveen/Java/public', exist_ok=True)
os.makedirs('/home/naveen/Java/src/assets', exist_ok=True)

print(f"Loading input image: {input_path}")
input_img = Image.open(input_path)

print("Removing background with AI model...")
output_img = remove(input_img)

# Trim transparent edges
bbox = output_img.getbbox()
if bbox:
    # Add a slight padding if needed or crop to person
    output_cropped = output_img.crop(bbox)
else:
    output_cropped = output_img

output_cropped.save(output_public, 'PNG')
output_cropped.save(output_assets, 'PNG')
print(f"Saved transparent portrait to:\n  - {output_public}\n  - {output_assets}")
