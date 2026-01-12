import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, ArrowRight, Save, Calendar, Filter, Users, IndianRupee, LayoutGrid, CheckCircle2, FileDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SalaryIncrementPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedBranch, setSelectedBranch] = useState<string>("043");

  return (
    <AppLayout>
      <div className="p-6 max-w-full mx-auto">
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 -mx-6 -mt-6 px-8 py-10 mb-8 border-b border-indigo-900 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="flex items-center justify-between relative z-10">
            <div>
              <h1 className="text-4xl font-black text-white uppercase tracking-tighter italic">Salary Increment Planning</h1>
              <p className="text-indigo-300 mt-2 font-medium tracking-tight">Executive compensation modeling & appraisal engine</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/10 shadow-2xl flex items-center gap-6">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-lg transition-all duration-500 ${step >= s ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/50' : 'bg-slate-800 text-slate-500'}`}>
                    {s}
                  </div>
                  {s < 3 && <div className={`w-12 h-1 rounded-full ${step > s ? 'bg-indigo-500' : 'bg-slate-800'}`} />}
                </div>
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <Card className="border-none shadow-2xl bg-white dark:bg-slate-900 max-w-2xl mx-auto overflow-hidden">
                <CardHeader className="bg-slate-50 p-8 border-b border-slate-100">
                  <CardTitle className="text-xl font-black uppercase tracking-widest text-slate-800 flex items-center gap-3">
                    <Calendar className="w-6 h-6 text-indigo-600" /> Phase 1: Temporal Context
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Start Year</Label>
                      <Input defaultValue="2026" className="h-14 rounded-2xl text-lg font-black bg-slate-50 border-slate-100" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-400">End Year</Label>
                      <Input defaultValue="2027" className="h-14 rounded-2xl text-lg font-black bg-slate-50 border-slate-100" />
                    </div>
                  </div>
                  <Button onClick={() => setStep(2)} className="w-full h-14 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black uppercase tracking-widest text-lg shadow-2xl">
                    Initialize Simulation <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <Card className="border-none shadow-2xl bg-white dark:bg-slate-900 max-w-2xl mx-auto overflow-hidden">
                <CardHeader className="bg-slate-50 p-8 border-b border-slate-100">
                  <CardTitle className="text-xl font-black uppercase tracking-widest text-slate-800 flex items-center gap-3">
                    <Filter className="w-6 h-6 text-indigo-600" /> Phase 2: Structural Targeting
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <div className="space-y-4">
                    <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Target Branch</Label>
                    <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                      <SelectTrigger className="h-14 rounded-2xl border-slate-100 bg-slate-50 text-lg font-bold">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        <SelectItem value="043">ASN HR CONSULTANCY (043)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-4">
                    <Button variant="outline" onClick={() => setStep(1)} className="flex-1 h-14 rounded-2xl font-black uppercase tracking-widest border-2">Back</Button>
                    <Button onClick={() => setStep(3)} className="flex-1 h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase tracking-widest shadow-2xl">
                      Access Roster
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
                <Card className="xl:col-span-1 border-none shadow-xl bg-white dark:bg-slate-900 overflow-hidden">
                  <CardHeader className="bg-slate-50 dark:bg-slate-800/50 p-6 border-b border-slate-100 dark:border-slate-800">
                    <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-indigo-600" /> Revision Logic
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800/50">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-indigo-400 block mb-2">Algorithm A: Threshold</Label>
                        <div className="flex gap-2">
                          <Input placeholder="Salary <" className="h-10 rounded-xl bg-white" />
                          <Input placeholder="New Val" className="h-10 rounded-xl bg-white" />
                        </div>
                        <Button className="w-full mt-3 h-10 rounded-xl bg-indigo-600 font-bold text-xs uppercase">Process Logic</Button>
                      </div>
                      <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-100 dark:border-emerald-800/50">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-emerald-400 block mb-2">Algorithm B: Percentage</Label>
                        <Input placeholder="Increment %" className="h-10 rounded-xl bg-white" />
                        <Button className="w-full mt-3 h-10 rounded-xl bg-emerald-600 font-bold text-xs uppercase">Process %</Button>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full h-12 rounded-xl border-2 font-black uppercase tracking-widest text-[10px]" onClick={() => setStep(2)}>
                      Reconfigure Search
                    </Button>
                  </CardContent>
                </Card>

                <Card className="xl:col-span-3 border-none shadow-2xl bg-white dark:bg-slate-900 overflow-hidden">
                  <CardHeader className="bg-slate-50 dark:bg-slate-800/50 p-6 flex flex-row items-center justify-between border-b border-slate-100 dark:border-slate-800">
                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                      <Users className="w-5 h-5 text-indigo-600" /> Modeling Roster
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button variant="outline" className="rounded-xl font-bold h-10 border-2">
                        <FileDown className="w-4 h-4 mr-2" /> Export Modeling Data
                      </Button>
                      <Button className="rounded-xl font-black uppercase tracking-widest text-[10px] bg-slate-900 text-white h-10 px-8">
                        Commit to Review
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-slate-50/50">
                            <TableHead className="font-black text-[10px] tracking-widest uppercase p-5">EmpCode</TableHead>
                            <TableHead className="font-black text-[10px] tracking-widest uppercase p-5">Full Name</TableHead>
                            <TableHead className="font-black text-[10px] tracking-widest uppercase p-5 text-right">Current CTC</TableHead>
                            <TableHead className="font-black text-[10px] tracking-widest uppercase p-5 text-right">New Proposed</TableHead>
                            <TableHead className="font-black text-[10px] tracking-widest uppercase p-5 text-right">Delta</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow className="border-b border-slate-50 hover:bg-indigo-50/30 transition-colors">
                            <TableCell className="p-5 font-mono font-bold text-indigo-600">5704</TableCell>
                            <TableCell className="p-5 font-bold">AMARJEET CHAUDHARY</TableCell>
                            <TableCell className="p-5 text-right font-medium">₹2,579.61</TableCell>
                            <TableCell className="p-5 text-right font-black text-emerald-600 italic">₹3,150.00</TableCell>
                            <TableCell className="p-5 text-right font-bold text-emerald-500 text-xs">+22.1%</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  );
}
