import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Plus, FileText, Download } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";

export default function Admin() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [selectedCourse, setSelectedCourse] = useState<"1eso" | "2eso" | "3eso">("1eso");
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  // Redirect if not admin
  if (user?.role !== "admin") {
    setLocation("/");
    return null;
  }

  // Get practices for selected course
  const { data: practices, isLoading } = trpc.practices.getByCourse.useQuery(selectedCourse);

  // Create practice mutation
  const createPracticeMutation = trpc.practices.create.useMutation({
    onSuccess: () => {
      // Refresh practices list
      trpc.useUtils().practices.getByCourse.invalidate(selectedCourse);
    },
  });

  // Upload file mutation
  const uploadFileMutation = trpc.practices.uploadFile.useMutation({
    onSuccess: () => {
      setUploadFile(null);
      // Refresh files list
      trpc.useUtils().practices.getFiles.invalidate();
    },
  });

  const handleCreatePractice = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    await createPracticeMutation.mutateAsync({
      courseYear: selectedCourse,
      practiceNumber: formData.get("practiceNumber") as string,
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      block: formData.get("block") as string,
      difficulty: formData.get("difficulty") as "fàcil" | "mitjana" | "difícil",
      objectives: formData.get("objectives") as string,
      evaluationCriteria: formData.get("evaluationCriteria") as string,
      extensionContent: formData.get("extensionContent") as string,
    });

    e.currentTarget.reset();
  };

  const handleUploadFile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!uploadFile) return;

    const formData = new FormData(e.currentTarget);
    const practiceId = parseInt(formData.get("practiceId") as string);

    const buffer = await uploadFile.arrayBuffer();

    await uploadFileMutation.mutateAsync({
      practiceId,
      fileName: uploadFile.name,
      fileType: uploadFile.type,
      fileBuffer: Buffer.from(buffer),
    });

    e.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2" style={{ fontFamily: "'Merriweather', serif" }}>
            Panel d'Administració
          </h1>
          <p className="text-slate-600">Gestiona pràctiques, arxius i recursos</p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="practices" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="practices">Pràctiques</TabsTrigger>
            <TabsTrigger value="files">Arxius</TabsTrigger>
          </TabsList>

          {/* Practices Tab */}
          <TabsContent value="practices" className="space-y-6">
            {/* Course Selector */}
            <Card>
              <CardHeader>
                <CardTitle>Selecciona Curs</CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={selectedCourse} onValueChange={(value: any) => setSelectedCourse(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1eso">1r ESO</SelectItem>
                    <SelectItem value="2eso">2n ESO</SelectItem>
                    <SelectItem value="3eso">3r ESO</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Create Practice Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Crear Nova Pràctica
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreatePractice} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="practiceNumber">Número de Pràctica</Label>
                      <Input
                        id="practiceNumber"
                        name="practiceNumber"
                        placeholder="e.g., 1.1"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="title">Títol</Label>
                      <Input
                        id="title"
                        name="title"
                        placeholder="Títol de la pràctica"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Descripció</Label>
                    <Textarea
                      id="description"
                      name="description"
                      placeholder="Descripció de la pràctica"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="block">Bloc</Label>
                      <Input
                        id="block"
                        name="block"
                        placeholder="e.g., Programació Seqüencial"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="difficulty">Dificultat</Label>
                      <Select name="difficulty" defaultValue="mitjana">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fàcil">Fàcil</SelectItem>
                          <SelectItem value="mitjana">Mitjana</SelectItem>
                          <SelectItem value="difícil">Difícil</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="objectives">Objectius d'Aprenentatge</Label>
                    <Textarea
                      id="objectives"
                      name="objectives"
                      placeholder="Llistat d'objectius (JSON array)"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="evaluationCriteria">Criteris d'Avaluació</Label>
                    <Textarea
                      id="evaluationCriteria"
                      name="evaluationCriteria"
                      placeholder="Criteris d'avaluació"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="extensionContent">Contingut d'Ampliació</Label>
                    <Textarea
                      id="extensionContent"
                      name="extensionContent"
                      placeholder="Contingut per a ampliació"
                      rows={3}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={createPracticeMutation.isPending}
                    className="w-full"
                  >
                    {createPracticeMutation.isPending ? "Creant..." : "Crear Pràctica"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Practices List */}
            <Card>
              <CardHeader>
                <CardTitle>Pràctiques del Curs</CardTitle>
                <CardDescription>
                  {isLoading ? "Carregant..." : `${practices?.length || 0} pràctiques`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <p className="text-slate-600">Carregant pràctiques...</p>
                ) : practices && practices.length > 0 ? (
                  <div className="space-y-2">
                    {practices.map((practice) => (
                      <div
                        key={practice.id}
                        className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-slate-900">
                              {practice.practiceNumber} - {practice.title}
                            </h3>
                            <p className="text-sm text-slate-600">{practice.block}</p>
                          </div>
                          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                            {practice.difficulty}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-600">Cap pràctica creada per a aquest curs</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Files Tab */}
          <TabsContent value="files" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Pujar Arxiu
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUploadFile} className="space-y-4">
                  <div>
                    <Label htmlFor="practiceId">Pràctica</Label>
                    <Input
                      id="practiceId"
                      name="practiceId"
                      type="number"
                      placeholder="ID de la pràctica"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="file">Arxiu</Label>
                    <Input
                      id="file"
                      type="file"
                      onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={!uploadFile || uploadFileMutation.isPending}
                    className="w-full"
                  >
                    {uploadFileMutation.isPending ? "Pujant..." : "Pujar Arxiu"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
