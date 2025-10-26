// src/models/User.ts
export class User {
    id: string | number;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    points?: number;
    role?: string;
    password?: string;

    constructor(
        id: string | number,
        firstName: string,
        lastName: string,
        email: string,
        phoneNumber: string,
        points: number = 0,
        role: string = 'customer'
    ) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.points = points;
        this.role = role;
    }

    // Get the user's full name
    get fullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }

    get initial(): string {
        return `${this.firstName.charAt(0)}${this.lastName.charAt(0)}`;
    }

    // Static method to create a User instance from a plain object
    static fromObject(data: Partial<User>): User {
        return new User(
            data.id ?? 0,
            data.firstName ?? '',
            data.lastName ?? '',
            data.email ?? '',
            data.phoneNumber ?? '',
            data.points ?? 0,
            data.role ?? 'customer'
        );
    }

    // Method to update user details
    updateDetails(updateData: Partial<User>): void {
        Object.assign(this, updateData);
    }

    // Method to add loyalty points
    addPoints(points: number): void {
        this.points = (this.points || 0) + points;
    }

    // Method to deduct loyalty points
    deductPoints(points: number): void {
        this.points = Math.max(0, (this.points || 0) - points);
    }

    // Convert user instance to a plain object
    toObject(): Record<string, any> {
        return {
            id: this.id,
            firstName: this.firstName,
            lastName: this.lastName,
            email: this.email,
            phoneNumber: this.phoneNumber,
            points: this.points,
        };
    }
}
