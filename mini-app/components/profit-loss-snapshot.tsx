"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProfitLossSnapshot() {
  const [buyPrice, setBuyPrice] = useState<string>("");
  const [currentPrice, setCurrentPrice] = useState<string>("");
  const [amountHeld, setAmountHeld] = useState<string>("");
  const [totalCost, setTotalCost] = useState<number | null>(null);
  const [currentValue, setCurrentValue] = useState<number | null>(null);
  const [profitLoss, setProfitLoss] = useState<number | null>(null);
  const [profitLossPct, setProfitLossPct] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const calculate = () => {
    const buy = parseFloat(buyPrice);
    const current = parseFloat(currentPrice);
    const amount = parseFloat(amountHeld);

    if (isNaN(buy) || isNaN(current) || isNaN(amount)) {
      setError("Please enter valid numbers.");
      setTotalCost(null);
      setCurrentValue(null);
      setProfitLoss(null);
      setProfitLossPct(null);
      return;
    }

    const cost = buy * amount;
    const value = current * amount;
    const pl = value - cost;
    const pct = (pl / cost) * 100;

    setTotalCost(cost);
    setCurrentValue(value);
    setProfitLoss(pl);
    setProfitLossPct(pct);
    setError(null);
  };

  const reset = () => {
    setBuyPrice("");
    setCurrentPrice("");
    setAmountHeld("");
    setTotalCost(null);
    setCurrentValue(null);
    setProfitLoss(null);
    setProfitLossPct(null);
    setError(null);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Profit and Loss Snapshot</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="buy-price">Buy Price</Label>
          <Input
            id="buy-price"
            type="number"
            value={buyPrice}
            onChange={(e) => setBuyPrice(e.target.value)}
            placeholder="e.g., 100.00"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="current-price">Current Price</Label>
          <Input
            id="current-price"
            type="number"
            value={currentPrice}
            onChange={(e) => setCurrentPrice(e.target.value)}
            placeholder="e.g., 150.00"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="amount-held">Amount Held</Label>
          <Input
            id="amount-held"
            type="number"
            value={amountHeld}
            onChange={(e) => setAmountHeld(e.target.value)}
            placeholder="e.g., 10"
          />
        </div>
        <div className="flex gap-2">
          <Button onClick={calculate}>Calculate</Button>
          <Button variant="outline" onClick={reset}>Reset</Button>
        </div>
        {error && <p className="text-destructive">{error}</p>}
        {(totalCost !== null) && (
          <div className="mt-4 space-y-1">
            <p><strong>Total Cost:</strong> {totalCost.toFixed(2)}</p>
            <p><strong>Current Value:</strong> {currentValue?.toFixed(2)}</p>
            <p><strong>P/L Amount:</strong> {profitLoss?.toFixed(2)}</p>
            <p><strong>P/L Percentage:</strong> {profitLossPct?.toFixed(2)}%</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
