import java.util.Scanner;

class Employee {

    String name;
    int age;
    String region;
    int experience;

    String location;
    String role;
    String employeeId;

    // Constructor 1
    Employee(String name, int age, String region) {

        this.name = name;
        this.age = age;
        this.region = region;

        // Region ke basis par location assign karna
        if (region.equalsIgnoreCase("Delhi")) {
            location = "Gurugram";
        }
        else if (region.equalsIgnoreCase("Mumbai")) {
            location = "Thane";
        }
        else if (region.equalsIgnoreCase("Bangalore")) {
            location = "Electronic City";
        }
        else if (region.equalsIgnoreCase("Hyderabad")) {
            location = "HITEC City";
        }
        else {
            location = "Nearest Available Office";
        }

        employeeId = "EMP" + age + "0900";
    }

    // Constructor 2
    Employee(String name, int age, String region, int experience) {

        this.name = name;
        this.age = age;
        this.region = region;
        this.experience = experience;

        // Region ke basis par location assign karna
        if (region.equalsIgnoreCase("Delhi")) {
            location = "Gurugram";
        }
        else if (region.equalsIgnoreCase("Mumbai")) {
            location = "Thane";
        }
        else if (region.equalsIgnoreCase("Bangalore")) {
            location = "Electronic City";
        }
        else if (region.equalsIgnoreCase("Hyderabad")) {
            location = "HITEC City";
        }
        else {
            location = "Nearest Available Office";
        }

        // Experience ke basis par role assign karna
        if (experience < 1) {
            role = "Intern";
        }
        else if (experience <= 2) {
            role = "Junior Developer";
        }
        else if (experience <= 5) {
            role = "Software Developer";
        }
        else if (experience <= 8) {
            role = "Senior Developer";
        }
        else {
            role = "Team Lead";
        }

        employeeId = "EMP" + age + "02";
    }

    // Employee details display karna
    void display() {

        System.out.println("\n----- Employee Details -----");

        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("Region: " + region);
        System.out.println("Experience: " + experience + " years");
        System.out.println("Assigned Location: " + location);
        System.out.println("Assigned Role: " + role);
        System.out.println("Employee ID: " + employeeId);
    }
}

public class employee {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter employee name: ");
        String name = sc.nextLine();

        System.out.print("Enter employee age: ");
        int age = sc.nextInt();

        sc.nextLine();

        System.out.print("Enter your region: ");
        String region = sc.nextLine();

        System.out.print("Enter your experience in years: ");
        int experience = sc.nextInt();

        // Constructor 2 call
        Employee e1 = new Employee(name, age, region, experience);

        // Display employee details
        e1.display();

        sc.close();
    }
}