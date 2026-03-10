
async function promiseparallel() {

    console.log("Starting parallel promises...");

    console.time("promiseparallel");

    const [result1, result2, result3] = await Promise.all([
        new Promise(resolve => setTimeout(()=>resolve("Result of Promise 1"),2000)),
        new Promise(resolve => setTimeout(()=>resolve("Result of Promise 2"),2000)),
        new Promise(resolve => setTimeout(()=>resolve("Result of Promise 3"),2000))

    ]);

    console.log(result1, result2, result3);
    console.timeEnd("promiseparallel");
}

promiseparallel();

