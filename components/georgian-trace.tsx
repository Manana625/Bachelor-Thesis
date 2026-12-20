"use client";

import { useRef, useEffect, useState, useImperativeHandle, forwardRef } from "react";
// @ts-ignore    as opentype.js lacks full type definitions
import opentype from "opentype.js";
import { Button } from "@/components/ui/button";

interface GeorgianTraceProps {
    letter: string;
    showBackground?: boolean;
    onResult?: (correct: boolean) => void;
}

// We still expose triggerCheck because Quiz needs to call it.
// We remove clearCanvas from the exposed ref because GeorgianTrace manages its own clear.
export interface GeorgianTraceRef {
    triggerCheck: () => Promise<void>;
    isChecking: boolean;
    clearCanvas: () => void;
}

const GeorgianTrace = forwardRef<GeorgianTraceRef, GeorgianTraceProps>(
    ({ letter, showBackground = true, onResult }, ref) => {
        const [checking, setChecking] = useState(false);

        const canvasRef = useRef<HTMLCanvasElement | null>(null);
        const containerRef = useRef<HTMLDivElement | null>(null);

        const [canvasWidth, setCanvasWidth] = useState(400);
        const fixedCanvasHeight = 280;

        const [drawing, setDrawing] = useState(false);
        const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
        const [letterPath, setLetterPath] = useState<Path2D | null>(null);
        const [font, setFont] = useState<opentype.Font | null>(null);
        const [prediction, setPrediction] = useState<string | null>(null);

        useEffect(() => {
            opentype.load("/fonts/NotoSansGeorgian.ttf", (err: Error | null, loadedFont: opentype.Font | null) => {
                if (err) {
                    console.error("Font could not be loaded:", err);
                } else {
                    setFont(loadedFont);
                }
            });
        }, []);

        // responsive width
        useEffect(() => {
            const handleResize = () => {
                if (containerRef.current) {
                    setCanvasWidth(containerRef.current.offsetWidth);
                }
            };
            window.addEventListener("resize", handleResize);
            handleResize();
            return () => window.removeEventListener("resize", handleResize);
        }, []);

        useEffect(() => {
            if (!font) return;

            const glyph = font.charToGlyph(letter);
            const bbox = glyph.getBoundingBox();

            const targetWidth = canvasWidth * 0.7;
            const targetHeight = fixedCanvasHeight * 0.7;

            const glyphWidthInFontUnits = bbox.x2 - bbox.x1;
            const glyphHeightInFontUnits = bbox.y2 - bbox.y1;

            let scaleX = glyphWidthInFontUnits > 0 ? targetWidth / glyphWidthInFontUnits : 1;
            let scaleY = glyphHeightInFontUnits > 0 ? targetHeight / glyphHeightInFontUnits : 1;

            const bestScale = Math.min(scaleX, scaleY);
            const fontSize = bestScale * font.unitsPerEm;
            const currentScale = fontSize / font.unitsPerEm;

            const offsetX = (canvasWidth / 2) - (((bbox.x1 + bbox.x2) / 2) * currentScale);
            const offsetY = (fixedCanvasHeight / 2) + (((bbox.y1 + bbox.y2) / 2) * currentScale);

            const path = glyph.getPath(offsetX, offsetY, fontSize);
            const p = new Path2D();

            type PathCommand =
                | { type: "M" | "L"; x: number; y: number }
                | { type: "C"; x1: number; y1: number; x2: number; y2: number; x: number; y: number }
                | { type: "Q"; x1: number; y1: number; x: number; y: number }
                | { type: "Z" };

            (path.commands as PathCommand[]).forEach((cmd) => {
                switch (cmd.type) {
                    case "M":
                        p.moveTo(cmd.x, cmd.y);
                        break;
                    case "L":
                        p.lineTo(cmd.x, cmd.y);
                        break;
                    case "C":
                        p.bezierCurveTo(cmd.x1, cmd.y1, cmd.x2, cmd.y2, cmd.x, cmd.y);
                        break;
                    case "Q":
                        p.quadraticCurveTo(cmd.x1, cmd.y1, cmd.x, cmd.y); 
                        break;
                    case "Z":
                        p.closePath();
                        break;
                }
            });

            setLetterPath(p);
        }, [font, letter, canvasWidth, fixedCanvasHeight]);

        // Draw faint outline
        const drawLetter = () => {
            const canvas = canvasRef.current;
            if (!canvas || !letterPath) return;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Letter background
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Faint outline
            if (showBackground) {
                ctx.strokeStyle = "#cccccc";
                ctx.lineWidth = 4;
                ctx.fillStyle = "#e0e0e0";
                ctx.stroke(letterPath);
            }
        };

        useEffect(() => {
            drawLetter();
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [letterPath, showBackground]);

        const getXY = (e: React.MouseEvent | React.TouchEvent) => {
            const canvas = canvasRef.current;
            if (!canvas) return null;
            const rect = canvas.getBoundingClientRect();

            if ("touches" in e && e.touches.length > 0) {
                return {
                    x: e.touches[0].clientX - rect.left,
                    y: e.touches[0].clientY - rect.top,
                };
            } else if ("clientX" in e) {
                return {
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                };
            }
            return null;
        };

        const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
            e.preventDefault();
            setDrawing(true);
            const coords = getXY(e);
            if (coords) {
                setPoints([coords]);
            }
        };

        const stopDrawing = (e: React.MouseEvent | React.TouchEvent) => {
            e.preventDefault();
            setDrawing(false);
        };

        const draw = (e: React.MouseEvent | React.TouchEvent) => {
            e.preventDefault();
            if (!drawing) return;
            const newPoint = getXY(e);
            if (!newPoint) return;

            setPoints((prev) => {
                const newPoints = [...prev, newPoint];
                drawLine(prev[prev.length - 1], newPoint);
                return newPoints;
            });
        };

        const drawLine = (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext("2d");
            if (!ctx || !canvas) return;

            ctx.strokeStyle = "#000";
            ctx.lineWidth = 12;
            ctx.lineCap = "round";

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
        };

        const handleClear = () => {
            setPoints([]);
            drawLetter();
            setPrediction(null);
        };

        const handleCheck = async () => {
            if (checking) return;
            setChecking(true);

            if (points.length === 0) {
                setPrediction("Canvas is blank!");
                if (onResult) onResult(false);
                return;
            }
            const canvas = canvasRef.current;
            if (!canvas) {
                onResult?.(true); // Assume correct if canvas is unavailable
                setChecking(false);
                return;
            }

            try {
                const dataUrl = canvas.toDataURL("image/png");
                const blob = await (await fetch(dataUrl)).blob();
                const formData = new FormData();
                formData.append("image", blob, "drawing.png");
                formData.append("target", letter);

                const controller = new AbortController();
                const timeout = setTimeout(() => controller.abort(), 3000); // 3s timeout
                const apiUrl = process.env.NEXT_PUBLIC_ML_API_URL;

                const response = await fetch(`${apiUrl}/predict`, {
                    method: "POST",
                    body: formData,
                    signal: controller.signal,
                });

                clearTimeout(timeout);

                const result = await response.json();
                setPrediction(result.message);
                onResult?.(result.correct);
            } catch (error) {
                console.warn("Model unavailable, assuming correct:", error);
                setPrediction("No model response – accepted as correct.");
                onResult?.(true); // Assume correct if error or timeout
            } finally {
                setChecking(false);
            }
        };

        useImperativeHandle(ref, () => ({
            triggerCheck: handleCheck,
            isChecking: checking,
            clearCanvas: handleClear,
        }));

        return (
            <div className="text-center pb-5">
                <div
                    ref={containerRef}
                    style={{
                        width: "100%",
                        maxWidth: "600px",
                        margin: "0 auto",
                        padding: "0 10px", // horizontal padding for small screens
                        boxSizing: "border-box",
                    }}
                >
                    <canvas
                        ref={canvasRef}
                        width={canvasWidth}
                        height={fixedCanvasHeight}
                        style={{
                            width: "100%",
                            height: `${fixedCanvasHeight}px`,
                            border: "2px dashed #d1d5db",
                            borderRadius: "0.75rem",
                            background: "#fff",
                            touchAction: "none",
                        }}
                        onMouseDown={startDrawing}
                        onMouseUp={stopDrawing}
                        onMouseMove={draw}
                        onTouchStart={startDrawing}
                        onTouchEnd={stopDrawing}
                        onTouchMove={draw}
                    />
                </div>

                <div style={{ marginTop: "10px" }}>
                    <Button
                        onClick={handleClear}
                        variant="default" 
                        size="sm" 
                    >
                        Clear
                    </Button>
                </div>

                {prediction && (
                    <div style={{ marginTop: "2px", fontSize: "1rem" }}>
                        <strong>Feedback:</strong> {prediction}
                    </div>
                )}
            </div>
        );
    }
);
GeorgianTrace.displayName = "GeorgianTrace";
export default GeorgianTrace;