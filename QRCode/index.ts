import * as React from "react";
import { webLightTheme } from "@fluentui/react-components";
import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { QRCode as QRCodeView } from "./QRCode";
import { buildContent, pickSize, readColor, readLevel } from "./qr";

export class PCFQRCode implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    public init(context: ComponentFramework.Context<IInputs>): void {
        // Fit the code to the width it gets when no size is set.
        context.mode.trackContainerResize(true);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        const p = context.parameters;
        const field = p.content;
        const width = context.mode.allocatedWidth;

        return React.createElement(QRCodeView, {
            content: buildContent(field.raw, p.contentFormat.raw),
            size: pickSize(p.size.raw, width > 0 ? width : undefined),
            fgColor: readColor(p.foregroundColour.raw, "#000000"),
            bgColor: readColor(p.backgroundColour.raw, "#ffffff"),
            level: readLevel(p.errorCorrection.raw),
            showText: p.showText.raw === "yes",
            allowDownload: p.allowDownload.raw !== "no",
            align: p.alignment.raw === "center" ? "center" : "start",
            masked: field.security?.readable === false,
            theme: context.fluentDesignLanguage?.tokenTheme ?? webLightTheme,
            getString: (key: string) => context.resources.getString(key),
        });
    }

    public getOutputs(): IOutputs {
        // Display only: the control never changes the field.
        return {};
    }

    public destroy(): void {
        // Nothing to clean up: the platform unmounts the React tree.
    }
}
