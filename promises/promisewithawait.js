
async function sequentialPromise() {

    console.log("Starting sequential promises...");

    console.time("sequentialPromise");

    const result1 = await new Promise(resolve =>
        setTimeout(() =>
            resolve("Result of Promise 1")
        , 2000));

    const result2 = await new Promise(resolve =>
        setTimeout(() =>
            resolve("Result of Promise 2")
    , 2000));

    console.log(result1, result2);
    console.timeEnd("sequentialPromise");

}

  sequentialPromise();