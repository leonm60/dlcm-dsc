import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Clock, Coins, Camera, ChartBar, ArrowUp, ArrowDown, Redo, X, Upload } from "lucide-react";

const TIME_OPTIONS = [
  { value: "5s", label: "5 Seconds" },
  { value: "15s", label: "15 Seconds" },
  { value: "1m", label: "1 Minute" },
  { value: "15m", label: "15 Minutes" }
];

const CURRENCY_PAIRS = [
  { value: "EUR/USD", label: "EUR/USD", description: "Euro / US Dollar" },
  { value: "GBP/USD", label: "GBP/USD", description: "British Pound / US Dollar" },
  { value: "USD/JPY", label: "USD/JPY", description: "US Dollar / Japanese Yen" },
  { value: "AUD/USD", label: "AUD/USD", description: "Australian Dollar / US Dollar" },
  { value: "USD/CAD", label: "USD/CAD", description: "US Dollar / Canadian Dollar" },
  { value: "USD/CHF", label: "USD/CHF", description: "US Dollar / Swiss Franc" },
  { value: "NZD/USD", label: "NZD/USD", description: "New Zealand Dollar / US Dollar" },
  { value: "EUR/GBP", label: "EUR/GBP", description: "Euro / British Pound" },
  { value: "EUR/JPY", label: "EUR/JPY", description: "Euro / Japanese Yen" },
  { value: "GBP/JPY", label: "GBP/JPY", description: "British Pound / Japanese Yen" },
  { value: "EUR/AUD", label: "EUR/AUD", description: "Euro / Australian Dollar" },
  { value: "GBP/AUD", label: "GBP/AUD", description: "British Pound / Australian Dollar" },
  { value: "AUD/JPY", label: "AUD/JPY", description: "Australian Dollar / Japanese Yen" },
  { value: "CAD/JPY", label: "CAD/JPY", description: "Canadian Dollar / Japanese Yen" },
  { value: "CHF/JPY", label: "CHF/JPY", description: "Swiss Franc / Japanese Yen" },
  { value: "EUR/CHF", label: "EUR/CHF", description: "Euro / Swiss Franc" },
  { value: "GBP/CHF", label: "GBP/CHF", description: "British Pound / Swiss Franc" },
  { value: "AUD/CAD", label: "AUD/CAD", description: "Australian Dollar / Canadian Dollar" },
  { value: "NZD/JPY", label: "NZD/JPY", description: "New Zealand Dollar / Japanese Yen" },
  { value: "EUR/CAD", label: "EUR/CAD", description: "Euro / Canadian Dollar" }
];

interface AnalysisResult {
  prediction: 'UP' | 'DOWN';
  confidence: number;
  strength: string;
  marketCondition: string;
  timeFrame: string;
  currencyPair: string;
  createdAt: Date;
}

export default function Home() {
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedCurrency, setSelectedCurrency] = useState<string>("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const { toast } = useToast();

  const generateRandomAnalysis = (): AnalysisResult => {
    const predictions: ('UP' | 'DOWN')[] = ['UP', 'DOWN'];
    const prediction = predictions[Math.floor(Math.random() * predictions.length)];
    
    const confidence = Math.floor(Math.random() * 31) + 60; // 60-90%
    
    const strengths = ['Weak', 'Moderate', 'Strong', 'Very Strong'];
    const strength = strengths[Math.floor(Math.random() * strengths.length)];
    
    const conditions = ['Stable', 'Volatile', 'Trending', 'Sideways'];
    const marketCondition = conditions[Math.floor(Math.random() * conditions.length)];
    
    return {
      prediction,
      confidence,
      strength,
      marketCondition,
      timeFrame: selectedTime,
      currencyPair: selectedCurrency,
      createdAt: new Date(),
    };
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select an image under 10MB",
          variant: "destructive",
        });
        return;
      }

      setUploadedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      
      toast({
        title: "Image uploaded successfully",
        description: `${file.name} (${(file.size / 1024 / 1024).toFixed(1)} MB)`,
      });
    }
  };

  const removeImage = () => {
    setUploadedFile(null);
    setPreviewUrl("");
    
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
  };

  const startAnalysis = async () => {
    if (!selectedTime || !selectedCurrency) return;
    
    setIsAnalyzing(true);
    
    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const result = generateRandomAnalysis();
    setAnalysisResult(result);
    setIsAnalyzing(false);
    
    toast({
      title: "Analysis complete",
      description: `Prediction: ${result.prediction} with ${result.confidence}% confidence`,
    });
  };

  const newAnalysis = () => {
    setAnalysisResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const canAnalyze = selectedTime && selectedCurrency;

  return (
    <div className="min-h-screen bg-bg-light dark:bg-black">
      {/* Header */}
      <header className="bg-primary text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">
              <ChartBar className="inline mr-2" size={20} />
              Binary Analyzer
            </h1>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm">Live</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Time Selection */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <Clock className="mr-2 text-primary" size={20} />
              Select Time Frame
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {TIME_OPTIONS.map((option) => (
                <Button
                  key={option.value}
                  variant={selectedTime === option.value ? "default" : "outline"}
                  className="py-3 px-4 h-auto"
                  onClick={() => setSelectedTime(option.value)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Currency Pair Selection */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <Coins className="mr-2 text-primary" size={20} />
              Currency Pair
            </h2>
            <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
              <SelectTrigger className="w-full py-3 px-4 h-auto">
                <SelectValue placeholder="Select Currency Pair" />
              </SelectTrigger>
              <SelectContent className="max-h-60">
                {CURRENCY_PAIRS.map((pair) => (
                  <SelectItem key={pair.value} value={pair.value}>
                    <div className="flex items-center justify-between w-full">
                      <span className="font-medium">{pair.label}</span>
                      <span className="text-sm text-muted-foreground ml-4">{pair.description}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Photo Upload */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <Camera className="mr-2 text-primary" size={20} />
              Upload Chart Image (Optional)
            </h2>
            
            {!previewUrl ? (
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center transition-colors duration-200 hover:border-primary">
                <input
                  type="file"
                  id="photoUpload"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileUpload}
                />
                <label htmlFor="photoUpload" className="cursor-pointer">
                  <Upload className="mx-auto text-4xl text-muted-foreground mb-4" size={48} />
                  <p className="text-muted-foreground mb-2">Tap to upload chart image</p>
                  <p className="text-sm text-muted-foreground">PNG, JPG up to 10MB</p>
                </label>
              </div>
            ) : (
              <div className="mt-4">
                <div className="relative inline-block">
                  <img
                    src={previewUrl}
                    alt="Uploaded chart preview"
                    className="max-w-full h-auto rounded-lg shadow-md max-h-64 object-cover"
                  />
                  <Button
                    size="sm"
                    variant="destructive"
                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full p-0"
                    onClick={removeImage}
                  >
                    <X size={16} />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {uploadedFile?.name} ({uploadedFile && (uploadedFile.size / 1024 / 1024).toFixed(1)} MB)
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Analysis Button */}
        <Card>
          <CardContent className="p-6">
            <Button
              className="w-full py-4 px-6 h-auto"
              onClick={startAnalysis}
              disabled={!canAnalyze || isAnalyzing}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 animate-spin" size={20} />
                  Analyzing...
                </>
              ) : (
                <>
                  <ChartBar className="mr-2" size={20} />
                  Start Analysis
                </>
              )}
            </Button>
            
            <p className={`text-sm text-center mt-3 ${canAnalyze ? 'text-success' : 'text-muted-foreground'}`}>
              {canAnalyze 
                ? 'Ready to analyze - tap to start' 
                : 'Select time frame and currency pair to enable analysis'
              }
            </p>
          </CardContent>
        </Card>

        {/* Results Display */}
        {analysisResult && (
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center">
                <ChartBar className="mr-2 text-primary" size={20} />
                Analysis Result
              </h2>

              {/* Prediction Result */}
              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
                  analysisResult.prediction === 'UP' ? 'bg-success' : 'bg-danger'
                }`}>
                  {analysisResult.prediction === 'UP' ? (
                    <ArrowUp className="text-3xl text-white" size={32} />
                  ) : (
                    <ArrowDown className="text-3xl text-white" size={32} />
                  )}
                </div>
                <h3 className={`text-2xl font-bold mb-2 ${
                  analysisResult.prediction === 'UP' ? 'text-success' : 'text-danger'
                }`}>
                  {analysisResult.prediction === 'UP' ? 'CALL (UP)' : 'PUT (DOWN)'}
                </h3>
                <p className="text-muted-foreground">
                  Predicted price movement: {analysisResult.prediction === 'UP' ? 'Upward' : 'Downward'}
                </p>
              </div>

              {/* Confidence Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary">{analysisResult.confidence}%</div>
                  <div className="text-sm text-muted-foreground">Confidence</div>
                </div>
                <div className="bg-muted rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary">{analysisResult.strength}</div>
                  <div className="text-sm text-muted-foreground">Signal Strength</div>
                </div>
              </div>

              {/* Analysis Details */}
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Time Frame:</span>
                  <span className="font-medium">{analysisResult.timeFrame}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Currency Pair:</span>
                  <span className="font-medium">{analysisResult.currencyPair}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Analysis Time:</span>
                  <span className="font-medium">
                    {analysisResult.createdAt.toLocaleTimeString()} UTC
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">Market Condition:</span>
                  <span className="font-medium">{analysisResult.marketCondition}</span>
                </div>
              </div>

              {/* New Analysis Button */}
              <Button
                variant="outline"
                className="w-full mt-6 py-3 px-6 h-auto"
                onClick={newAnalysis}
              >
                <Redo className="mr-2" size={20} />
                New Analysis
              </Button>
            </CardContent>
          </Card>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p className="mb-2">Binary Options Analyzer</p>
            <p className="text-xs">⚠️ This is for educational purposes only. Not financial advice.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}