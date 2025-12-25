const sleep = (ms) => new Promise((resolve) => setTimeout (resolve, ms)); // Функция sleep (ms) создаёт промис, который выполняется через заданное количество миллисекунд с помощью setTimeout

const uploadFile = async (name, size) => {                                // Асинхронная функция uploadFile(name, size) логирует начало загрузки файла с именем и размером
  console.log(`Начали загрузку файла: ${name} (${size}) MB`);

  await sleep(size * 10);                                                 //  Имитирует время загрузки, зависящее от размера

  console.log(`Файл был загружен ${name}`);                               //  Логирует, что файл загружен
};

const runCloud = async () => {                                            //  Асинхронная функция runCloud() логирует запуск «облака»
  console.log('Облако было запущено');

  await Promise.all([                                                     //  Ждёт завершения всех загрузок через await Promise.all (паралельно грузит 2 файла)
    uploadFile('photo.jpg', 200),
    uploadFile('video.mp4', 500),
  ]);

  console.log('Загрузка завершена');                                      //  После завершения обеих загрузок логирует «Загрузка завершена»
};

runCloud();                                                               //  Обращаемся к функции для старта процесса