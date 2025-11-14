import { useLicense } from "@/hooks/use-license";

import { Button } from "@hypr/ui/components/ui/button";
import { Card } from "@hypr/ui/components/ui/card";
import { Input } from "@hypr/ui/components/ui/input";
import { Label } from "@hypr/ui/components/ui/label";

export default function Billing() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card className="p-6 sm:p-8">
        <ProSection />
      </Card>
    </div>
  );
}

function ProSection() {
  const l = useLicense();

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <Label className="text-sm font-medium text-foreground">Your License Key</Label>
        <Input
          type="text"
          value={l.getLicense.data?.key?.replace(/./g, "•") || ""}
          disabled
          className="h-11 font-mono text-sm bg-muted/30 border-border/50 cursor-not-allowed"
        />
      </div>
      <div className="pt-2">
        <Button
          variant="outline"
          disabled={l.deactivateLicense.isPending}
          onClick={() => l.deactivateLicense.mutate({})}
          className="text-destructive hover:text-destructive-foreground hover:bg-destructive/10 hover:border-destructive/50 transition-all duration-200"
        >
          Deactivate Device
        </Button>
        <p className="text-sm text-muted-foreground mt-3">
          This will allow you to use your license on another device
        </p>
      </div>
    </div>
  );
}

// Section header removed
