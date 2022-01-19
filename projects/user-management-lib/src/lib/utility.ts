export class Utility {
    static getProfileLetters(firstName = " ", lastName = " ") {
        return (firstName[0] + lastName[0]).trim().toUpperCase()
    }

    static getCustomerProfileLetters(name = " ") {
        let result = name.split(' ');
        if (result.length === 1) {
            return Utility.getProfileLetters(name, name);
        }
        return Utility.getProfileLetters(result[0], result[result.length-1]);
    }
}