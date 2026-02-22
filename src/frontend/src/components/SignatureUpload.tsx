import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Upload, X } from 'lucide-react';
import { ExternalBlob } from '../backend';
import { toast } from 'sonner';

interface SignatureUploadProps {
  onSignatureChange: (blob: ExternalBlob | null) => void;
}

export default function SignatureUpload({ onSignatureChange }: SignatureUploadProps) {
  const [signaturePreview, setSignaturePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file (PNG, JPG)');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    try {
      setIsUploading(true);
      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      
      const blob = ExternalBlob.fromBytes(uint8Array);
      
      const previewUrl = URL.createObjectURL(file);
      setSignaturePreview(previewUrl);
      
      onSignatureChange(blob);
      toast.success('Signature uploaded successfully');
    } catch (error) {
      console.error('Error uploading signature:', error);
      toast.error('Failed to upload signature');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemove = () => {
    setSignaturePreview(null);
    onSignatureChange(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl border-l-4 border-primary pl-3">
          Signature
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="signature">Service Engineer Signature *</Label>
            <p className="text-sm text-muted-foreground">
              Upload a photo of the service engineer's signature (PNG or JPG, max 5MB)
            </p>
            
            {signaturePreview ? (
              <div className="relative inline-block">
                <img
                  src={signaturePreview}
                  alt="Signature preview"
                  className="max-h-32 border rounded-lg"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  className="absolute -top-2 -right-2"
                  onClick={handleRemove}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="border-2 border-dashed rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <Label
                  htmlFor="signature"
                  className="cursor-pointer text-sm text-primary hover:underline"
                >
                  Click to upload signature
                </Label>
                <Input
                  id="signature"
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={handleFileChange}
                  className="hidden"
                  disabled={isUploading}
                />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label>Customer / Authorized Signatory</Label>
            <p className="text-sm text-muted-foreground">
              Customer signature will be collected on-site
            </p>
            <div className="h-24 border-2 border-dashed rounded-lg bg-muted/20 flex items-center justify-center">
              <span className="text-sm text-muted-foreground">To be signed on-site</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
