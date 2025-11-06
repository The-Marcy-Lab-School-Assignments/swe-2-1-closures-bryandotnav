// Feel free to use this space if you want!
const makeIdFunc = () => {
    let count = 0;
    const idCount = () => {
      count++;
      console.log(count);
    }
    return idCount;
};
  const idMaker1 = makeIdFunc();
  const idMaker2 = makeIdFunc();

  const makePasswordChecker = (correctPassword) => {
    let attempts = 0;
    const accountCheck = (guess) => {
      if(attempts >= 3){
        return "Account locked";
      } else if(guess === correctPassword){
        return true;
      } else {
        attempts++;
      }
    return accountCheck;
  };
};