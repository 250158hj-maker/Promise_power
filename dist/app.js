"use strict";
const REQUEST_URL = "google.com";
const RESOLVE_MSG = "Dummy Data";
const REJECT_MSG = "Connection Timeout";
const RANDOM_JUDGE = 0.7;
const DELAY_TIME = 1000;
const fakeRequest = (url) => {
    return new Promise((resolve, reject) => {
        const rand = Math.random();
        setTimeout(() => {
            if (rand < RANDOM_JUDGE) {
                resolve(`${RESOLVE_MSG} : ${url}`);
            }
            else {
                reject(RESOLVE_MSG);
            }
        }, DELAY_TIME);
    });
};
const derayedColorChange = (color, delay) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            document.body.style.backgroundColor = color;
            resolve();
        }, delay);
    });
};
fakeRequest(REQUEST_URL)
    .then((data) => {
    console.log(data);
})
    .catch((err) => {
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
//# sourceMappingURL=app.js.map