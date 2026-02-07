import { useState, useEffect } from "react";
import { Send, AlertTriangle, CheckCircle, Loader2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export function AlertAdminButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState("");
  const [alertType, setAlertType] = useState<string>("emergency");
  const [timer, setTimer] = useState(10);
  const [isCountdown, setIsCountdown] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!isCountdown) return;

    if (timer === 0) {
      handleSubmit();
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isCountdown, timer]);

  const alertTypes = [
    { id: "landslide", label: "Landslide", icon: "🏔️" },
  ];

  const handleSubmit = async () => {
    setIsSending(true);
    
    // Simulate sending alert (replace with actual API call)
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSending(false);
    setIsOpen(false);
    setMessage("");
    setIsCountdown(false);
    setTimer(10);
    
    toast({
      title: "Landslide Alert Sent",
      description: "Emergency responders have been notified. Stay safe!",
    });
  };

  const startCountdown = () => {
    setIsCountdown(true);
    setTimer(10);
  };

  const cancelCountdown = () => {
    setIsCountdown(false);
    setTimer(10);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => {
          setIsOpen(true);
          startCountdown();
        }}
        className={cn(
          "w-full py-4 rounded-xl font-semibold text-lg",
          "bg-alert-critical text-alert-critical-foreground",
          "flex items-center justify-center gap-3",
          "glow-critical hover:brightness-110 active:scale-[0.98]",
          "transition-all duration-200"
        )}
      >
        <Send className="w-6 h-6" />
        Send Alert
      </button>
    );
  }

  return (
    <div className="glass rounded-xl p-4 border border-alert-critical/30 animate-slide-up">
      <div className="flex items-center gap-2 mb-6">
        <AlertTriangle className="w-5 h-5 text-alert-critical" />
        <h3 className="font-semibold text-foreground">Report Landslide</h3>
      </div>

      {/* Message Input */}
      <div className="mb-6">
        <p className="text-xs text-muted-foreground mb-2">Confirm landslide alert:</p>
        <div className="p-4 bg-secondary rounded-lg border border-border text-center">
          <p className="text-lg font-semibold text-foreground">🏔️ Landslide Alert</p>
          <p className="text-xs text-muted-foreground mt-1">Your location will be shared with emergency responders</p>
        </div>
      </div>

      {/* Action Buttons */}
      {!isCountdown ? (
        <div className="flex gap-3">
          <button
            onClick={() => {
              setIsOpen(false);
              setMessage("");
            }}
            disabled={isSending}
            className={cn(
              "flex-1 py-3 rounded-lg font-medium text-sm",
              "bg-secondary text-secondary-foreground",
              "hover:bg-secondary/80 transition-colors",
              "disabled:opacity-50"
            )}
          >
            Cancel
          </button>
          <button
            onClick={startCountdown}
            disabled={isSending}
            className={cn(
              "flex-1 py-3 rounded-lg font-medium text-sm",
              "bg-alert-critical text-alert-critical-foreground",
              "flex items-center justify-center gap-2",
              "hover:brightness-110 transition-all",
              "disabled:opacity-70"
            )}
          >
            {isSending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send Alert
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="flex gap-3 items-center justify-center">
          <button
            onClick={() => {
              if (!isSending) cancelCountdown();
            }}
            disabled={isSending}
            className={cn(
              "w-16 h-16 rounded-full font-bold text-sm",
              "bg-secondary text-secondary-foreground",
              "flex items-center justify-center",
              "hover:bg-secondary/80 transition-colors",
              "disabled:opacity-50"
            )}
          >
            <X className="w-6 h-6" />
          </button>

          <div className="flex items-center justify-center">
            <button
              disabled
              className={cn(
                "w-20 h-20 rounded-full font-bold text-xl",
                "bg-alert-critical text-alert-critical-foreground",
                "flex items-center justify-center",
                "relative overflow-hidden",
                "disabled:opacity-70",
                "animate-pulse"
              )}
            >
              <div
                className="absolute inset-0 bg-alert-critical/30 origin-center"
                style={{
                  clipPath: `polygon(50% 50%, 50% 0, ${50 + 50 * Math.cos((timer / 10) * Math.PI * 2 - Math.PI / 2)}% ${50 + 50 * Math.sin((timer / 10) * Math.PI * 2 - Math.PI / 2)}%, 50% 50%)`,
                }}
              />
              <span className="relative z-10">{timer}</span>
            </button>
          </div>
        </div>
      )}

      <p className="text-[10px] text-muted-foreground text-center mt-3">
        Sending landslide alert to emergency responders
      </p>
    </div>
  );
}