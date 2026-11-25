class Student{
    String name;
    int age ; 

    Student(){
        name ="Unknown";
        age = 0;
    }
    Student(String n){
        name = "Naveen";
        age = 0;
    }

    Student(String n,int a){
        name = "Kunal";
        age = 20;
    }

    void display(){
        System.out.println("Name:" +name);
        System.out.println("Age:"+age);
    
    }
}
public class Constructor_Overloading{
    public static void main(String[] args){
        Student s1 = new Student();
        Student s2 = new Student("Naveen");
        Student s3 = new Student ("Kunal",20);

        s1.display();
        s2.display();
        s3.display();
    }
}