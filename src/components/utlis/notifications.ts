export const requestNotificationPermission = async () => {
  if (!("Notification" in window)) {
    alert("Browser does not support notifications");
    return false;
  }

  const permission = await Notification.requestPermission();

  return permission === "granted";
};



export const showNotification = async (
  title: string,
  body: string
) => {
  try {
    if (!("Notification" in window)) {
      alert("Notifications not supported");

      return {
        success: false,
      };
    }

    let permission = Notification.permission;

    // ASK ONLY IF NOT DECIDED
    if (permission === "default") {
      permission =
        await Notification.requestPermission();
    }

    if (permission !== "granted") {
      alert("Notification permission denied");

      return {
        success: false,
      };
    }

    const notification = new Notification(title, {
      body,
      icon: "/vite.svg",
    });

    notification.onshow = () => {
      console.log("Notification shown");

      alert("Notification sent successfully");
    };

    notification.onclick = () => {
      console.log("Notification clicked");
    };

    notification.onerror = () => {
      console.log("Notification error");

      alert("Notification failed");
    };

    return {
      success: true,
    };
  } catch (error) {
    console.log(error);

    alert("Something went wrong");

    return {
      success: false,
    };
  }
};