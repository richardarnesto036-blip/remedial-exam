
function findTwoSum(nums, target) {
    const seen = {};
  
    for (let i = 0; i < nums.length; i++) {
      const current = nums[i];
      const complement = target - current;  
      if (seen.hasOwnProperty(complement)) { 
        return [seen[complement], i];
      }
  
      seen[current] = i;
    }
    return null;
  }
  
  function findTwoSumNested(nums, target) {
    for (let i = 0; i < nums.length; i++) {
      for (let j = i + 1; j < nums.length; j++) {
        if (nums[i] + nums[j] === target) {
          return [i, j];
        }
      }
    }
    return null;
  }
  
  console.log("--- Problem 2: Two Sum ---");
  console.log(findTwoSum([2, 7, 11, 15], 9));    
  console.log(findTwoSum([3, 2, 4], 6));          
  console.log(findTwoSum([3, 3], 6));            
  console.log("--- Nested Loop Verification ---");
  console.log(findTwoSumNested([2, 7, 11, 15], 9));  
  console.log(findTwoSumNested([3, 2, 4], 6));        