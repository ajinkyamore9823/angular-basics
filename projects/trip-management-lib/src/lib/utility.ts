/*
    // jscpd:ignore-start
*/
export class Utility {
  static getProfileLetters(firstName = " ", lastName = " ") {
     // Trim both names to handle leading or trailing spaces
    firstName = firstName.trim();
    lastName = lastName.trim();
    
    // Use safe indexing to avoid errors with empty strings
    const firstInitial = firstName.charAt(0).toUpperCase();
    const lastInitial = lastName.charAt(0).toUpperCase();

    // Combine initials and return the result
    return (firstInitial + lastInitial).trim();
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

export const sortAscTable = (list, key) =>  {
    function compare(a, b) {
        a = a[key];
        b = b[key];
        var type = (typeof (a) === 'string' ||
          typeof (b) === 'string') ? 'string' : 'number';
        var result;
        if (type === 'string') result = a.localeCompare(b);
        else result = a - b;
        return result;
      }
      return list.sort(compare);
}

/*
    // jscpd:ignore-end
  */

  /*
    // jscpd:ignore-start
  */  
export const sortDescTable = (list, key) =>  {
    function compare(a, b) {
        a = a[key];
        b = b[key];
        var type = (typeof (a) === 'string' ||
          typeof (b) === 'string') ? 'string' : 'number';
        var result;
        if (type === 'string') result = b.localeCompare(a);
        else result = b - a;
        return result;
      }
      return list.sort(compare);
}
/*
    // jscpd:ignore-end
  */