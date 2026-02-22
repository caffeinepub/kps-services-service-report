import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface ServiceReport {
    id: string;
    customerName: string;
    sparePartsUsed: string;
    serviceDocumentation: string;
    declaration: string;
    equipmentDetails: string;
    customerAddress: string;
    signaturePhoto: ExternalBlob;
    observations: string;
}
export interface backendInterface {
    createServiceReport(id: string, customerName: string, customerAddress: string, equipmentDetails: string, serviceDocumentation: string, sparePartsUsed: string, observations: string, declaration: string, signaturePhoto: ExternalBlob): Promise<void>;
    getAllServiceReports(): Promise<Array<ServiceReport>>;
    getServiceReport(id: string): Promise<ServiceReport>;
}
