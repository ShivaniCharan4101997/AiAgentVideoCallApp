import React from "react";
import { useParams } from "react-router-dom";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

const VideoPage = () => {
  const { roomId } = useParams();
  const containerRef = React.useRef(null);

  React.useEffect(() => {
    const appID = parseInt(import.meta.env.VITE_APP_ID);
    const serverSecret = import.meta.env.VITE_SERVER_SECRET;

    if (!appID || !serverSecret) {
      console.error("❌ Environment variables are undefined");
      return;
    }

    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomId,
      Date.now().toString(),
      "Shivani"
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);
    if (!zp || typeof zp.joinRoom !== "function") {
      console.error("❌ Failed to create Zego instance");
      return;
    }

    zp.joinRoom({
      container: containerRef.current,
      sharedLinks: [
        {
          name: "Copy link",
          url:
            window.location.protocol +
            "//" +
            window.location.host +
            window.location.pathname +
            "?roomID=" +
            roomId,
        },
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.OneONoneCall,
      },
    });
  }, [roomId]);

  return <div ref={containerRef} style={{ width: "100vw", height: "100vh" }} />;
};

export default VideoPage;
