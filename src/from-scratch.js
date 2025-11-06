const makeIdFunc = () => {
  let count = 0;
  const idCount = () => {
    count++;
    console.log(count);
  }
  return idCount;
};

const makePasswordChecker = (correctPassword) => {
  let attempts = 0;
  const accountCheck = (guess) => {
    if(attempts >= 3){
      return "Account locked";
    } else if(guess === correctPassword){
      return true;
    } else {
      attempts++;
      return false;
    }
  };
  return accountCheck;
};
const makeMultiplier = (multiplier) => {
  const arrayMultiplier = (arr) =>{
    return arr.map((numbers)=>{
      return numbers * multiplier
    })
  }
  return arrayMultiplier;
};

const makeFilterByLength = (length) => {
  const maxLength = (arr) => {
    return arr.filter((strs)=> strs.length <= length)
  }
  return maxLength;
};

const makeGradeTracker = () => {
  const grades = [];
  return {
    addGrade(num){
      if(num <= 100 && num >=0){
        grades.push(num)
        return true
      } else if(num > 100 || num < 0){
        return false
      }
    },
    getAverage(){
      if(grades.length === 0){
        return 0
      }
      const totalGrade = grades.reduce((acc, currentVal)=>{
        return acc + currentVal;
      }, 0)
      const average = totalGrade / grades.length;
      return average
    }
  }
};

const makeShoppingList = () => {
  const items = [];
  return {
    getItems(){
      return [...items]
    },
    addItem(item){
      items.push(item)
      console.log(`${item} successfully added! Now you have ${items.length} item(s).`)
      return items.length;
    },
    removeItem(item){
      const index = items.indexOf(item);
      if(index >= 0){
        items.splice(index, 1)
        console.log(`${item} successfully removed. You now have ${items.length} item(s).`)
        return true
      } else {
        console.log(`${item} not found.`)
        return false
      }
    }
  }
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
