'use client';

import { Card, CardContent } from "@/components/ui/card";
import CountSummaryChart from "@/components/CountSummaryChart";
import DistributionCharts from "@/components/DistributionCharts";
import DiversityChart from "@/components/DiversityChart";
import ConclusionSection from "@/components/ConclusionSection";
import { BarChart, PieChart, Radar } from "lucide-react";

export default function ComparisonPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white py-10 px-4 md:px-10 lg:px-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">
          Insect Observation Comparison
        </h1>
        <p className="text-gray-500 text-md max-w-2xl mx-auto">
          A visual comparison of insect diversity, order distribution, and ecological balance between Grassland and Mixed Shrubs.
        </p>
      </div>

      {/* Section 1: Summary */}
      <Card className="mb-6 border-l-4 border-blue-500 shadow-md hover:shadow-xl transition duration-300">
        <CardContent className="py-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart className="text-blue-500" size={20} />
            <h2 className="text-2xl font-semibold text-gray-800"> Summary of Insect Count</h2>
          </div>
          <p className="text-gray-600 mb-6">
            This bar chart compares the number of morphospecies and total specimens collected in two localities. 
            It highlights that <strong>Mixed Shrubs</strong> had more diversity but only slightly more total specimens.
          </p>
          <CountSummaryChart />
        </CardContent>
      </Card>

      {/* Section 2: Distribution */}
      <Card className="mb-6 border-l-4 border-purple-500 shadow-md hover:shadow-xl transition duration-300">
        <CardContent className="py-6">
          <div className="flex items-center gap-2 mb-4">
            <PieChart className="text-purple-500" size={20} />
            <h2 className="text-2xl font-semibold text-gray-800"> Distribution by Order</h2>
          </div>
          <p className="text-gray-600 mb-6">
            Pie charts below show insect order composition per locality. 
            In both locations, <strong>Orthoptera</strong> dominates. However, Grassland includes <em>Odonata & Hemiptera</em>, while Shrubs show<em>Lepidoptera & Diptera</em>presence—indicating 
            slightly different ecological conditions.
          </p>
          <DistributionCharts />
        </CardContent>
      </Card>

      {/* Section 3: Diversity */}
      <Card className="mb-6 border-l-4 border-green-500 shadow-md hover:shadow-xl transition duration-300">
        <CardContent className="py-6">
          <div className="flex items-center gap-2 mb-4">
            <Radar className="text-green-500" size={20} />
            <h2 className="text-2xl font-semibold text-gray-800"> Diversity Indices</h2>
          </div>
          <p className="text-gray-600 mb-6">
            The radar chart visualizes Shannon, Simpson, and Evenness indices. 
            Grassland has <strong>higher evenness</strong>, suggesting a more balanced ecosystem,
            even though Shrubs have more morphospecies.
          </p>
          <DiversityChart />
        </CardContent>
      </Card>

      {/* Section 4: Conclusion */}
      <ConclusionSection />
    </main>
  );
}
