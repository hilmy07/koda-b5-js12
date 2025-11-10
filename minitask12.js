function toLower(str) {
    let lower = "";

    for (let i = 0; i < str.length; i++) {
      let code = str.charCodeAt(i);

      // jika uppercase A-Z → ubah ke lowercase
      if (code >= 65 && code <= 90) {
        lower += String.fromCharCode(code + 32);
      } else {
        lower += str[i];
      }
    }

    return lower;
}

async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  const converted = users.map(user => {
    let email = user.email;

    return {
      email: toLower(email)
    };
  });

  console.log("=== async await tanpa built in method ===");
  console.log(converted);
}

async function getUsersBuiltIn() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();
    const converted = users.map(user => {
    let email = user.email;
    return {
      email: email.toLowerCase()
    };
  });

  console.log("=== async await dengan built in method ===");
  console.log(converted);
}

getUsers();
getUsersBuiltIn();

// then catch
function getUsersThenCatch() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(users => {
      const converted = users.map(user => {
        let email = user.email;
        return {
          email: toLower(email)
        };
      });

      console.log("=== then catch tanpa built in method ===");
      console.log(converted);
    })
    .catch(err => console.error(err));
}

getUsersThenCatch();

function getUsersThenCatchBuiltIn() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(users => {
      const converted = users.map(user => {
        let email = user.email;
        return {
          email: email.toLowerCase(email)
        };
      });

      console.log("=== then catch built in method ===");
      console.log(converted);
    })
    .catch(err => console.error(err));
}

getUsersThenCatchBuiltIn();