import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Textarea } from '@/components/ui/textarea'

export default function Home() {
  return (
    <div className="p-4">
      <div className="flex flex-col gap-y-4">
        <div>
          <Button variant="elevated">button</Button>
        </div>
        <div>
          <Input
            type="text"
            placeholder="input"
          />
        </div>
        <div>
          <Progress
            value={50}
            className="w-full"
          />
        </div>
        <div>
          <Textarea />
        </div>
        <div>
          <Checkbox />
        </div>
      </div>
    </div>
  )
}
