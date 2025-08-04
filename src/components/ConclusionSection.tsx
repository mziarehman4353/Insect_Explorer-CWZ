'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ConclusionSection() {
  return (
    <Card className="bg-white shadow-md rounded-2xl my-6 border border-gray-200">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-green-700">Conclusion</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 text-gray-700 text-[15px] leading-relaxed">
        <p>
          Our observations revealed an interesting story of insect life in two different habitats:
        </p>

        <p>
          <span className="font-semibold text-green-800">Mixed Shrubs</span> had a greater variety and number of insects. It’s like a bustling marketplace full of activity, many different stalls (species), and a crowd of visitors (specimens).
        </p>

        <p>
          <span className="font-semibold text-green-800">Grassland</span>, on the other hand, had fewer insects, but their population was more evenly distributed across species. It’s like a balanced classroom, where everyone participates not just a few loud voices.
        </p>

        <p>
          This balance led to higher Shannon Diversity and Evenness scores in Grassland meaning while it wasn’t the most crowded, it was the most organized in terms of ecological balance.
        </p>

        <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
          <p className="text-green-800 font-semibold">  What This Means:</p>
          <ul className="list-disc ml-5 mt-1 text-green-700">
            <li><strong>Diversity</strong> isn&apos;t just about having more species it&apos;s about balance too.</li>
            <li><strong>Grassland</strong> shows signs of a healthier, more stable ecosystem.</li>
            <li><strong>Mixed Shrubs</strong> may support more life, but it&apos;s more unevenly spread.</li>
          </ul>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full mt-4 text-sm border border-gray-300 rounded-lg">
            <thead className="bg-gray-100 text-gray-800">
              <tr>
                <th className="p-2 border text-left">Metric</th>
                <th className="p-2 border text-center">Grassland</th>
                <th className="p-2 border text-center">Mixed Shrubs</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2 border">Morphospecies</td>
                <td className="p-2 border text-center">6</td>
                <td className="p-2 border text-center font-semibold text-green-800">15</td>
              </tr>
              <tr>
                <td className="p-2 border">Total Specimens</td>
                <td className="p-2 border text-center">19</td>
                <td className="p-2 border text-center font-semibold text-green-800">24</td>
              </tr>
              <tr className="bg-green-50">
                <td className="p-2 border">Shannon Diversity</td>
                <td className="p-2 border text-center font-bold text-green-700">1.29 ✅</td>
                <td className="p-2 border text-center">1.075</td>
              </tr>
              <tr className="bg-green-50">
                <td className="p-2 border">Evenness</td>
                <td className="p-2 border text-center font-bold text-green-700">0.90 ✅</td>
                <td className="p-2 border text-center">0.732</td>
              </tr>
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
