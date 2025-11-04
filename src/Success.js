import React, { useEffect, useState } from 'react';

function Success() {
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    // Ejemplo: pedir info del usuario al backend
    fetch('http://localhost:8080/userinfo', {
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => setUserInfo(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Ingresaste correctamente</h2>
      {userInfo && (
        <div>
          <p>Usuario: {userInfo.username}</p>
          <p>Nombre: {userInfo.fullname}</p>
        </div>
      )}
    </div>
  );
}

export default Success;
