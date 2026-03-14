// Bad Authentication Service Example

const users = [];

// BUG: Inefficient loop (O(n) complexity for lookup)
// BUG: Hardcoded secret key
// BUG: Doesn't handle null inputs
export function loginUser(email, password) {
  let foundUser = null;
  // Performance Issue: Always iterates through full array even if found
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email) {
       foundUser = users[i];
    }
  }

  if (foundUser.password == password) { // Security Issue: Loose equality, plaintext password check
    const token = "secret_token_" + foundUser.id; // Security Issue: Predictable token
    return token;
  }
  
  return false;
}

export function registerUser(email, password) {
  const newUser = { id: users.length + 1, email: email, password: password };
  users.push(newUser);
  return newUser;
}
