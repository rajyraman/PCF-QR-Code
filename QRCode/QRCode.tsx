import * as React from "react";
import { QRCodeSVG } from "qrcode.react";
import { Button, FluentProvider, makeStyles, Menu, MenuItem, MenuList, MenuPopover, MenuTrigger, shorthands, Text, Theme, tokens } from "@fluentui/react-components";
import { fileNameFor, Level } from "./qr";

export interface QRCodeProps {
    content: string;
    size: number;
    fgColor: string;
    bgColor: string;
    level: Level;
    showText: boolean;
    allowDownload: boolean;
    align: "start" | "center";
    masked: boolean;
    theme: Theme;
    getString: (key: string) => string;
}

const useStyles = makeStyles({
    root: { width: "100%", backgroundColor: "transparent" },
    stack: { display: "flex", flexDirection: "column", ...shorthands.gap(tokens.spacingVerticalS), maxWidth: "100%" },
    start: { alignItems: "flex-start" },
    center: { alignItems: "center" },
    code: { display: "block", maxWidth: "100%", height: "auto" },
    empty: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        boxSizing: "border-box",
        maxWidth: "100%",
        ...shorthands.padding(tokens.spacingVerticalS),
        ...shorthands.border(tokens.strokeWidthThin, "dashed", tokens.colorNeutralStroke1),
        ...shorthands.borderRadius(tokens.borderRadiusMedium),
        color: tokens.colorNeutralForeground3,
        backgroundColor: tokens.colorNeutralBackground2,
    },
    text: { wordBreak: "break-all", color: tokens.colorNeutralForeground2 },
});

/** qrcode.react throws when the text doesn't fit in a QR code; show a message instead of breaking the form. */
class Boundary extends React.Component<{ fallback: React.ReactNode; resetKey: string }, { failed: boolean }> {
    state = { failed: false };
    static getDerivedStateFromError() {
        return { failed: true };
    }
    componentDidUpdate(prev: { resetKey: string }) {
        if (prev.resetKey !== this.props.resetKey && this.state.failed) this.setState({ failed: false });
    }
    render() {
        // The children (code, text and download button) are replaced as a whole.
        return this.state.failed ? this.props.fallback : <>{this.props.children}</>;
    }
}

function download(href: string, name: string) {
    const a = document.createElement("a");
    a.href = href;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
}

export const QRCode: React.FC<QRCodeProps> = (p) => {
    const styles = useStyles();
    const svgRef = React.useRef<SVGSVGElement>(null);

    const svgText = () => {
        const svg = svgRef.current;
        if (!svg) return undefined;
        const clone = svg.cloneNode(true) as SVGSVGElement;
        clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        clone.setAttribute("width", String(p.size));
        clone.setAttribute("height", String(p.size));
        clone.removeAttribute("class");
        return new XMLSerializer().serializeToString(clone);
    };

    const saveSvg = () => {
        const text = svgText();
        if (!text) return;
        const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
        download(url, `${fileNameFor(p.content)}.svg`);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    const savePng = () => {
        const text = svgText();
        if (!text) return;
        // Draw the SVG at least 512px so printed codes stay sharp.
        const px = Math.max(p.size, 512);
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement("canvas");
            canvas.width = canvas.height = px;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(img, 0, 0, px, px);
            download(canvas.toDataURL("image/png"), `${fileNameFor(p.content)}.png`);
        };
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`;
    };

    const box = (message: string) => (
        <div className={styles.empty} style={{ width: p.size, height: p.size }}>
            <Text size={200}>{message}</Text>
        </div>
    );

    let body: React.ReactNode;
    if (p.masked) body = box("****");
    else if (!p.content) body = box(p.getString("Empty"));
    else {
        body = (
            <Boundary resetKey={p.content} fallback={box(p.getString("TooLong"))}>
                    <QRCodeSVG
                        ref={svgRef}
                        className={styles.code}
                        value={p.content}
                        size={p.size}
                        fgColor={p.fgColor}
                        bgColor={p.bgColor}
                        level={p.level}
                        marginSize={2}
                        role="img"
                        aria-label={p.getString("Aria_Code").replace("{0}", p.content)}
                    />
                {p.showText && (
                    <Text size={200} className={styles.text} style={{ maxWidth: Math.max(p.size, 160) }}>
                        {p.content}
                    </Text>
                )}
                {p.allowDownload && (
                    <Menu>
                        <MenuTrigger disableButtonEnhancement>
                            <Button size="small" appearance="subtle">{p.getString("Download")}</Button>
                        </MenuTrigger>
                        <MenuPopover>
                            <MenuList>
                                <MenuItem onClick={savePng}>{p.getString("Download_Png")}</MenuItem>
                                <MenuItem onClick={saveSvg}>{p.getString("Download_Svg")}</MenuItem>
                            </MenuList>
                        </MenuPopover>
                    </Menu>
                )}
            </Boundary>
        );
    }

    return (
        <FluentProvider theme={p.theme} className={styles.root}>
            <div className={`${styles.stack} ${p.align === "center" ? styles.center : styles.start}`}>{body}</div>
        </FluentProvider>
    );
};
