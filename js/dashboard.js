
document.addEventListener("DOMContentLoaded", async function () {
  const COGNITO_DOMAIN =
    "https://us-east-1hcvlmd6gs.auth.us-east-1.amazoncognito.com";

  const CLIENT_ID = "2k3t1dtb1fj2b59rnttb7e4hab";

  const REDIRECT_URI =
    "https://d1v7l4nuv6pi6l.cloudfront.net/dashboard/index.html";

  const LOGOUT_URI =
    "https://d1v7l4nuv6pi6l.cloudfront.net/dashboard/login.html";

  const status = document.getElementById("dashboard-status");
  const content = document.getElementById("dashboard-content");
  const userDisplay = document.getElementById("dashboard-user");
  const logoutButton = document.getElementById("logoutButton");

  function denyAccess(message) {
    status.textContent = message;
    content.hidden = true;
    logoutButton.hidden = true;
  }

  function decodeJwt(token) {
    const parts = token.split(".");

    if (parts.length !== 3) {
      throw new Error("Invalid token.");
    }

    const base64 = parts[1]
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    return JSON.parse(
      decodeURIComponent(
        atob(base64)
          .split("")
          .map(char =>
            "%" + char.charCodeAt(0).toString(16).padStart(2, "0")
          )
          .join("")
      )
    );
  }

  function showDashboard(claims) {
    const groups = claims["cognito:groups"] || [];

    const authorized =
      groups.includes("Owner") ||
      groups.includes("Employee");

    if (!authorized) {
      sessionStorage.removeItem("cognito_id_token");
      denyAccess("Access denied. Your account is not authorized.");
      return;
    }

    const role = groups.includes("Owner") ? "Owner" : "Employee";

    status.textContent = "Login successful.";
    userDisplay.textContent =
      `Signed in as ${claims.email || "Staff member"} (${role})`;

    content.hidden = false;
    logoutButton.hidden = false;
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const returnedState = params.get("state");
    const oauthError = params.get("error");

    if (oauthError) {
      denyAccess("Login failed: " +
        (params.get("error_description") || oauthError));
      return;
    }

    if (code) {
      const savedState =
        sessionStorage.getItem("cognito_oauth_state");

      const verifier =
        sessionStorage.getItem("cognito_pkce_verifier");

      if (!savedState || returnedState !== savedState || !verifier) {
        denyAccess("Login verification failed. Please sign in again.");
        return;
      }

      sessionStorage.removeItem("cognito_oauth_state");
      sessionStorage.removeItem("cognito_pkce_verifier");

      const response = await fetch(
        `${COGNITO_DOMAIN}/oauth2/token`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: new URLSearchParams({
            grant_type: "authorization_code",
            client_id: CLIENT_ID,
            code: code,
            redirect_uri: REDIRECT_URI,
            code_verifier: verifier
          })
        }
      );

      if (!response.ok) {
        throw new Error("Cognito token exchange failed.");
      }

      const tokens = await response.json();

      if (!tokens.id_token) {
        throw new Error("Cognito did not return an ID token.");
      }

      sessionStorage.setItem(
        "cognito_id_token",
        tokens.id_token
      );

      // Remove the authorization code from the browser address.
      window.history.replaceState(
        {},
        document.title,
        REDIRECT_URI
      );
    }

    const idToken =
      sessionStorage.getItem("cognito_id_token");

    if (!idToken) {
      denyAccess("Please sign in to access the dashboard.");
      return;
    }

    const claims = decodeJwt(idToken);

    if (
      claims.exp * 1000 <= Date.now() ||
      claims.iss !==
        "https://cognito-idp.us-east-1.amazonaws.com/us-east-1_HCVLMd6GS"
    ) {
      sessionStorage.removeItem("cognito_id_token");
      denyAccess("Your session has expired. Please sign in again.");
      return;
    }

    showDashboard(claims);

  } catch (error) {
    console.error("Dashboard authentication error:", error);
    denyAccess("Unable to verify your login. Please sign in again.");
  }

  logoutButton.addEventListener("click", function () {
    sessionStorage.removeItem("cognito_id_token");
    sessionStorage.removeItem("cognito_pkce_verifier");
    sessionStorage.removeItem("cognito_oauth_state");

    window.location.href =
      `${COGNITO_DOMAIN}/logout?` +
      new URLSearchParams({
        client_id: CLIENT_ID,
        logout_uri: LOGOUT_URI
      }).toString();
  });
});
