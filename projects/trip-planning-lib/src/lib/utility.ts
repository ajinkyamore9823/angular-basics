export class Utility {
  
}

/*
    // jscpd:ignore-start
*/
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