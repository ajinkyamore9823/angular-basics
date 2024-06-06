// stringUtils.js
export const snakeToCamel = str =>
    str.toLowerCase().replace(/([-_][a-z])/g, group =>
      group.toUpperCase().replace(/[-_]/g, '')
    );
  
  export const snakeToColumn = str =>
    str.toLowerCase().replace(/([-_][a-z])/g, group =>
      group.toUpperCase().replace(/[-_]/g, ' ')
    );
  
  export const snakeToHyphen = str =>
    str.toLowerCase().replace(/([-_ ][a-z])/g, group =>
      group.toUpperCase().replace(/[_ ]/g, '-')
    );
  
  export const snakeToVariable = str =>
    str.toLowerCase().replace(/([-_ ][a-z])/g, group =>
      group.toUpperCase().replace(/[-_ ]/g, '')
    );
  
  export const capitalizeFirstLetter = string =>
    string.charAt(0).toUpperCase() + string.slice(1);
  