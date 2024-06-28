/*
    // jscpd:ignore-start
  */
export class Utility {
    static getProfileLetters(firstName = " ", lastName = " ") {
        return (firstName[0] + lastName[0]).trim().toUpperCase()
    }

    getSelectedEntityById(key) {
        return Utility.getWindowQueryParams()[key]
    }

    static getCustomerProfileLetters(name = " ") {
        let result = name.split(' ');
        if (result.length === 1) {
            return Utility.getProfileLetters(name, name);
        }
        return Utility.getProfileLetters(result[0], result[result.length - 1]);
    }

    static getWindowQueryParams(): any {
        const url = (window.location.href.split("?")[1] || "")
        const o = {}
        if (url.length === 0) { return o; }
        url.split("&").forEach((kv) => { const [k, v] = kv.split("="); o[k] = v })
        return o;
    }
    static getVal(key, form, missedFields) {

        const v = form.get(key).value || ""
        console.log(key, v)
        if (v.length === 0) { missedFields.push(key) }
        return v;
    }
}
/*
    // jscpd:ignore-end
  */