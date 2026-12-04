export const handleSignupApi = async (userData) => {
  try {
    const response = await fetch('http://localhost:3000/api/v1/auth/register', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    return response
  } catch (error) {
    console.error('Error signing up:', error);
    throw error;
  }
};
export const handleLoginApi = async (userData) => {
  try {
    const response = await fetch('http://localhost:3000/api/v1/auth/login', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    return response
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

export const handleRefreshApi = async () => {
  try {
    const response = await fetch('http://localhost:3000/api/v1/auth/refresh-access-token', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response;
  } catch (error) {
    console.error('Error refreshing token:', error);
    throw error;
  }
};

export const handleLogoutApi = async () => {
  try {
    const response = await fetch('http://localhost:3000/api/v1/auth/logout', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response;
  } catch (error) {
    console.error('Error logging out:', error);
    throw error;
  }
};
