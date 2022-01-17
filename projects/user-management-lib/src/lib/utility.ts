export class Utility {
    static getProfileLetters(firstName = " ", lastName = " ") {
        return (firstName[0] + lastName[0]).trim().toUpperCase()
    }

    static getCustomerProfileLetters(name = " ") {
        let result = name.split(' ');
        if (result.length > 0) {
            if (result.length == 1) {
                name = result[0].charAt(0) + result[0].charAt(result[0].length-1);
            }
            else {
                name = result[0].charAt(0) + result[result[0].length-1].charAt(0);
            }
        }
        return (name).trim().toUpperCase()
    }
}