import React, { ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/renderer/components/ui/card';

interface SectionProps {
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
}

/**
 * Section component for wrapping each component demo section
 * Provides consistent styling and structure for component showcases
 */
function Section({ title, description, icon, children }: SectionProps) {
  return (
    <Card className="mb-20 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-blue-500/5 to-blue-500/10">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 rounded-lg">
            {icon}
          </div>
          <div>
            <CardTitle className="text-2xl font-bold">{title}</CardTitle>
            <CardDescription className="text-base">
              {description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}

export default Section;