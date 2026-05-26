import { bootstrapCameraKit } from "@snap/camera-kit";

(async function () {

    const cameraKit = await bootstrapCameraKit({
        apiToken:'eyJhbGciOiJIUzI1NiIsImtpZCI6IkNhbnZhc1MyU0hNQUNQcm9kIiwidHlwIjoiSldUIn0.eyJhdWQiOiJjYW52YXMtY2FudmFzYXBpIiwiaXNzIjoiY2FudmFzLXMyc3Rva2VuIiwibmJmIjoxNzc5NzY4Njg5LCJzdWIiOiJmYTY4MGVkYS1hN2EyLTQ1ZjktODE5OC0xMWVhNTkwZTAzOTh-U1RBR0lOR341Yzc0ZGQyMy01ZTliLTQzMDktODI1OC03YjAzNThjMjNhZjIifQ.U5SYCYBVLR_zrLLqQuIv28RwWhN9cGum9nWoV1IDzJU'
    });

    const liveRenderTarget = document.getElementById('canvas') as HTMLCanvasElement;

    const session = await cameraKit.createSession({liveRenderTarget});

    const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
        facingMode: 'user'
        }
    })

    await session.setSource(mediaStream);
    await session.play();

    const lens = await cameraKit.lensRepository.loadLens('49414230875','5bf94b3b-4eff-45b8-bdb1-70cb14d7484f')
    await session.applyLens(lens);

})();