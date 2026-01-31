const REQUEST_URL: string = "google.com";

const RESOLVE_MSG: string = "Dummy Data";
const REJECT_MSG: string = "Connection Timeout";
const RANDOM_JUDGE: number = 0.7;
const DELAY_TIME: number = 1000;

const fakeRequest = (url: string): Promise<string> => {
  return new Promise((resolve: Function, reject: Function) => {
    const rand: number = Math.random();
    setTimeout(() => {
      if (rand < RANDOM_JUDGE) {
        resolve(`${RESOLVE_MSG} : ${url}`);
      } else {
        reject(RESOLVE_MSG);
      }
    }, DELAY_TIME);
  });
};

const derayedColorChange = (color: string, delay: number): Promise<unknown> => {
  return new Promise((resolve: Function, reject?: Function) => {
    setTimeout(() => {
      document.body.style.backgroundColor = color;
      resolve();
    }, delay);
  });
};

fakeRequest(REQUEST_URL)
  .then((data: string) => {
    console.log(data);
  })
  .catch((err: string) => {
    console.log(err);
  });

// 簡単のためマジックナンバーを使用する
derayedColorChange("red", DELAY_TIME)
  .then(() => derayedColorChange("orange", DELAY_TIME))
  .then(() => derayedColorChange("yellow", DELAY_TIME))
  .then(() => derayedColorChange("green", DELAY_TIME))
  .then(() => derayedColorChange("blue", DELAY_TIME))
  .then(() => derayedColorChange("indigo", DELAY_TIME))
  .then(() => derayedColorChange("violet", DELAY_TIME))
  .catch(() => {
    console.log("Error!!!");
  });
