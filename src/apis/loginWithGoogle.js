const BASE_URL = import.meta.env.VITE_BACKEND_URL;

export const loginWithGoogle = async (idToken) => {
  try {
    const response = await fetch(`${BASE_URL}/auth/google`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ idToken }),
      credentials: "include",
    });

    const data = await response.json();

    return data;
  } catch (err) {
    console.log("error", err);
  }
};
