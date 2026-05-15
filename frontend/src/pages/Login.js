const login = async () => {
  const res = await axios.post("http://localhost:5000/auth/login", {
    email,
    password
  });

  localStorage.setItem("token", res.data.token);

  // decode simple userId from token later (for now we fake it)
  const token = res.data.token;
  localStorage.setItem("token", token);

  alert("Login successful");
};
  return (
    <div>
      <h2>Login</h2>
      <input onChange={e => setEmail(e.target.value)} placeholder="email" />
      <input onChange={e => setPassword(e.target.value)} placeholder="password" />
      <button onClick={login}>Login</button>
    </div>
  );
}