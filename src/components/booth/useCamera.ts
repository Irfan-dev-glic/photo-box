import { useCallback, useEffect, useRef, useState } from 'react';

export type CameraError =
  | 'denied'
  | 'no-device'
  | 'in-use'
  | 'insecure'
  | 'unsupported'
  | 'unknown';

export function useCamera(facing: 'user' | 'environment' = 'user') {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<'idle' | 'requesting' | 'ready' | 'error'>('idle');
  const [error, setError] = useState<CameraError | null>(null);

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setStatus('idle');
  }, []);

  const fail = (e: CameraError) => {
    setError(e);
    setStatus('error');
  };

  const start = useCallback(async () => {
    if (!window.isSecureContext) {
      fail('insecure');
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      fail('unsupported');
      return;
    }
    setStatus('requesting');
    setError(null);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false,
      });
      streamRef.current = stream;
      const v = videoRef.current;
      if (v) {
        v.srcObject = stream;
        await v.play();
      }
      setStatus('ready');
    } catch (err) {
      const name = (err as DOMException).name;
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') fail('denied');
      else if (name === 'NotFoundError' || name === 'OverconstrainedError') fail('no-device');
      else if (name === 'NotReadableError' || name === 'TrackStartError') fail('in-use');
      else fail('unknown');
    }
  }, [facing]);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    };
  }, []);

  return { videoRef, status, error, start, stop };
}
