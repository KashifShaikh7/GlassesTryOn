import { bootstrapCameraKit } from "@snap/camera-kit";

(async function () {
    try {
        console.log("1. Script started");

        const liveRenderTarget = document.getElementById("canvas") as HTMLCanvasElement;

        if (!liveRenderTarget) {
            throw new Error("Canvas element not found!");
        }

        console.log("2. Canvas found", liveRenderTarget);

        // Give canvas a visible size
        liveRenderTarget.style.width = "100vw";
        liveRenderTarget.style.height = "100vh";

        const cameraKit = await bootstrapCameraKit({
            apiToken: "eyJhbGciOiJIUzI1NiIsImtpZCI6IkNhbnZhc1MyU0hNQUNQcm9kIiwidHlwIjoiSldUIn0.eyJhdWQiOiJjYW52YXMtY2FudmFzYXBpIiwiaXNzIjoiY2FudmFzLXMyc3Rva2VuIiwibmJmIjoxNzc5NzY4Njg5LCJzdWIiOiJmYTY4MGVkYS1hN2EyLTQ1ZjktODE5OC0xMWVhNTkwZTAzOTh-U1RBR0lOR341Yzc0ZGQyMy01ZTliLTQzMDktODI1OC03YjAzNThjMjNhZjIifQ.U5SYCYBVLR_zrLLqQuIv28RwWhN9cGum9nWoV1IDzJU"
        });

        console.log("3. Camera Kit initialized");

        const session = await cameraKit.createSession({
            liveRenderTarget
        });

        console.log("4. Session created");

        const mediaStream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: "user"
            }
        });

        console.log("5. Camera stream acquired", mediaStream);

        await session.setSource(mediaStream);

        console.log("6. Source attached");

        await session.play();

        console.log("7. Session playing");

        const lens = await cameraKit.lensRepository.loadLens(
            "49414230875",
            "5bf94b3b-4eff-45b8-bdb1-70cb14d7484f"
        );

        console.log("8. Lens loaded", lens);

        await session.applyLens(lens);

        console.log("9. Lens applied successfully");

    } catch (error) {
        console.error(" ERROR OCCURRED");
        console.error(error);

        if (error instanceof Error) {
            console.error("Message:", error.message);
            console.error("Stack:", error.stack);
        }
    }
})();