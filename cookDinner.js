const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const cookDinner = async () => {      // Асинхронная функция cookDinner() поочередно логирует каждый этап с заданным временем (все действия идут строго последовательно, потому что после каждого шага стоит await)
  console.log('Включаю плиту...');
  await sleep(1000);

  console.log('Режу овощи...');
  await sleep(2000); 

  console.log('Варю суп...');
  await sleep(3000); 

  console.log('Ужин готов!');
};

cookDinner();