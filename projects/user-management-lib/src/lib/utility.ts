export class Utility {
    static getProfileLetters(firstName = " ", lastName = " ") {
        return (firstName[0] + lastName[0]).trim().toUpperCase()
    }
}