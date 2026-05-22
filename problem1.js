
function isValidParentheses(str) {
    const stack = [];
    const matchingOpen = {
      ')': '(',
      '}': '{',
      ']': '[',
    };
    const openBrackets = new Set(['(', '{', '[']);
    for (let i = 0; i < str.length; i++) {
      const char = str[i];
  
      if (openBrackets.has(char)) {
        stack.push(char);
      } else {
        if (stack.length === 0) {
          return false;
        }
        const lastOpen = stack.pop();
        if (lastOpen !== matchingOpen[char]) {
          return false;
        }
      }
    }
    return stack.length === 0;
  }
  console.log("--- Problem 1: Valid Parentheses ---");
  console.log(isValidParentheses("()"));         
  console.log(isValidParentheses("()[]{}" ));    
  console.log(isValidParentheses("{[]}"));       
  console.log(isValidParentheses("(]"));         
  console.log(isValidParentheses("([)]"));       
  console.log(isValidParentheses(""));           
  console.log(isValidParentheses("{"));          