/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version
function cookRice() {
  console.log("Rice starting...");
  for (let i = 0; i < 1e9; i++) {}
  console.log("Rice done!");
} /* 
freeze mid-sentence because of the blocking for loop 
and the next log will not be executed until the cookRice() function is completed
The code is executed sequentially
*/

cookRice();
console.log("Am Farouk yells at the next customer");

// Non-blocking version

function cookRiceAsync() {
  console.log("Rice starting...");
  setTimeout(() => {}, 1000);
  console.log("Rice done!");
}

cookRiceAsync();
console.log("Am Farouk yells at the next customer");

// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------

function orderRice(callback: (mas: string) => void) {
  console.log("Calling the rice supplier...");
  setTimeout(() => {
    callback("Rice delivered!");
  }, 1000);
}

orderRice((message) => {
  console.log(message);
});
console.log("Am Farouk keeps serving customers while waiting");

// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------

const koshariOrder = new Promise<string>((resolve, reject) => {
  setTimeout(() => {
    resolve("Order ready! 🍝");
  }, 2000);
})
  .then((message) => {
    console.log(message);
  })
  .catch((err) => {
    console.error(err);
  });

const sauceOrder = new Promise<string>((resolve, reject) => {
  reject("We're out of da2a!");
})
  .then((message) => {
    console.log(message);
  })
  .catch((err) => {
    console.error(err);
  });

// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------

function getRice(): Promise<string> {
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve("Rice ready! 🍚");
    }, 1000);
  });
}

function getChickpeas(rice: string): Promise<string> {
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve("Chickpeas ready, rice was: " + rice);
    }, 1000);
  });
}

function getSauce(chickpeas: string): Promise<string> {
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve("Sauce added, previous: " + chickpeas);
    }, 1000);
  });
}

getRice()
  .then((rice) => {
    return getChickpeas(rice);
   })
  .then((chickpeas) => {
    return getSauce(chickpeas);
  }).then((sauce)=>{
   console.log(sauce);
  }).catch((err)=>{
   console.error(err);
  })

// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------


async function makeKoshari(){
   try{
      const rise = await getRice();
      const chickpeas = await getChickpeas(rise);
      const sauce = await getSauce(chickpeas);
      console.log(sauce);
   }catch(err){
      console.error(err);
   }
}

makeKoshari();