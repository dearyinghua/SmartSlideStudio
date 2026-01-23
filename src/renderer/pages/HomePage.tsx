function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">
          SmartSlide Studio
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-card rounded-lg border border-border hover:border-primary cursor-pointer transition-colors">
            <h2 className="text-xl font-semibold mb-2">新建课件</h2>
            <p className="text-muted-foreground">创建一个新的教学课件</p>
          </div>
          <div className="p-6 bg-card rounded-lg border border-border hover:border-primary cursor-pointer transition-colors">
            <h2 className="text-xl font-semibold mb-2">模板管理</h2>
            <p className="text-muted-foreground">管理和编辑课件模板</p>
          </div>
          <div className="p-6 bg-card rounded-lg border border-border hover:border-primary cursor-pointer transition-colors">
            <h2 className="text-xl font-semibold mb-2">新建模板</h2>
            <p className="text-muted-foreground">创建新的课件模板</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
