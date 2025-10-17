import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { categories } from '@/lib/data';
import { UploadCloud } from 'lucide-react';

export default function AdminUploadPage() {
  return (
    <main className="flex-1 flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Upload New Video</CardTitle>
          <CardDescription>
            Fill out the form below to add a new video to StreamVerse.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="title">Video Title</Label>
              <Input id="title" placeholder="e.g., The Future of AI" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Provide a detailed description of the video content."
                className="min-h-32"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category.toLowerCase()}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input id="tags" placeholder="AI, Machine Learning, Future" />
              </div>
            </div>
            <div className="grid gap-2">
               <Label htmlFor="video-file">Video File</Label>
              <div className="flex items-center justify-center w-full">
                  <Label
                      htmlFor="video-file"
                      className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted"
                  >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                          <p className="mb-2 text-sm text-muted-foreground">
                              <span className="font-semibold text-primary">Click to upload</span> or drag and drop
                          </p>
                          <p className="text-xs text-muted-foreground">MP4, WEBM, or OGG (MAX. 500MB)</p>
                      </div>
                      <Input id="video-file" type="file" className="hidden" />
                  </Label>
              </div>
            </div>
            <div className="flex justify-end gap-2">
                <Button variant="outline" type="reset">Cancel</Button>
                <Button type="submit">Upload Video</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
