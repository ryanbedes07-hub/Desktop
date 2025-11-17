// Very small in-memory/localStorage "auth" shim for local testing.
const LocalAuth = (function(){
  const KEY = 'local_users_v1';
  function load(){
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch(e){ return {}; }
  }
  function save(users){ localStorage.setItem(KEY, JSON.stringify(users)); }
  // Ensure a default admin account exists for local testing (username: 'admin', password: 'admin')
  try{
    const _u = load();
    if(!_u['admin']){
      _u['admin'] = { password: 'admin', profile: { fullname: 'Admin', role: 'admin' } };
      save(_u);
    }
  }catch(e){ /* ignore storage errors */ }
  return {
    createUser: async (email, password, profile={}) => {
      const users = load();
      if(users[email]) throw new Error('auth/email-already-in-use');
      // Ensure role field exists (default 'user')
      profile = Object.assign({ role: 'user' }, profile);
      users[email] = { password, profile };
      save(users);
      return { email, profile };
    },
    signIn: async (email, password) => {
      const users = load();
      const u = users[email];
      if(!u) throw new Error('auth/user-not-found');
      if(u.password !== password) throw new Error('auth/wrong-password');
      return { email, profile: u.profile };
    },
    sendPasswordReset: async (email) => {
      const users = load();
      if(!users[email]) throw new Error('auth/user-not-found');
      // For local testing, just return success
      return true;
    },
    // helper to read stored user (synchronous)
    getUser: (email) => {
      const users = load();
      return users[email] || null;
    }
  };
})();

export default LocalAuth;
