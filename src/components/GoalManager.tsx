import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Plus, Target, Trophy, Trash, Check, CalendarBlank, Sparkle } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { PersonalGoal } from '@/types'
import { motion, AnimatePresence } from 'framer-motion'

interface GoalManagerProps {
  goals: PersonalGoal[]
  onAddGoal: (goal: Omit<PersonalGoal, 'id' | 'createdAt' | 'current' | 'completedAt'>) => void
  onDeleteGoal: (goalId: string) => void
  onCompleteGoal: (goalId: string) => void
}

export function GoalManager({
  goals,
  onAddGoal,
  onDeleteGoal,
  onCompleteGoal
}: GoalManagerProps) {
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    category: 'events' as const,
    target: 10,
    reward: '',
    deadline: ''
  })

  const handleCreateGoal = () => {
    if (!newGoal.title || !newGoal.description || !newGoal.target) {
      toast.error('Wypełnij wszystkie wymagane pola')
      return
    }

    onAddGoal(newGoal)
    setShowCreateDialog(false)
    setNewGoal({
      title: '',
      description: '',
      category: 'events',
      target: 10,
      reward: '',
      deadline: ''
    })
    toast.success('Cel dodany!', {
      description: 'Śledź swój postęp w zakładce Cele'
    })
  }

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'events': return 'Wydarzenia'
      case 'training': return 'Treningi'
      case 'social': return 'Społeczność'
      case 'streak': return 'Seria'
      default: return category
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'events': return 'bg-primary'
      case 'training': return 'bg-secondary'
      case 'social': return 'bg-accent'
      case 'streak': return 'bg-orange-500'
      default: return 'bg-gray-500'
    }
  }

  const activeGoals = goals.filter(g => !g.completedAt && g.current < g.target)
  const completedGoals = goals.filter(g => g.completedAt || g.current >= g.target)

  return (
    <>
      <Card className="shadow-lifted border-2 border-primary/10">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <Target size={24} weight="duotone" className="text-white" />
                </div>
                Menedżer Celów
              </CardTitle>
              <CardDescription className="mt-2 text-base">
                Twórz i śledź swoje osobiste cele
              </CardDescription>
            </div>
            <Button onClick={() => setShowCreateDialog(true)} size="lg" className="btn-scale">
              <Plus size={20} className="mr-2" weight="bold" />
              Dodaj cel
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          {activeGoals.length === 0 && completedGoals.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 rounded-xl bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 border-2 border-dashed border-primary/20"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Target size={64} className="mx-auto mb-4 text-primary opacity-50" weight="duotone" />
              </motion.div>
              <h3 className="text-lg font-semibold mb-2">Nie masz jeszcze żadnych celów</h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
                Ustaw swój pierwszy cel i zacznij go realizować! Śledzenie postępów pomoże Ci pozostać zmotywowanym.
              </p>
              <Button onClick={() => setShowCreateDialog(true)} size="lg" className="btn-scale">
                <Plus size={20} className="mr-2" weight="bold" />
                Stwórz pierwszy cel
              </Button>
            </motion.div>
          ) : (
            <>
              {activeGoals.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <Sparkle size={20} weight="fill" className="text-primary" />
                      Aktywne cele
                      <Badge variant="secondary" className="ml-1">
                        {activeGoals.length}
                      </Badge>
                    </h3>
                  </div>
                  <div className="grid gap-4">
                    <AnimatePresence mode="popLayout">
                      {activeGoals.map((goal, index) => {
                        const progress = Math.min((goal.current / goal.target) * 100, 100)
                        const daysLeft = goal.deadline 
                          ? Math.ceil((new Date(goal.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
                          : null

                        return (
                          <motion.div
                            key={goal.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: index * 0.05 }}
                            className="p-5 rounded-xl border-2 bg-card hover:border-primary/30 transition-all duration-300 shadow-smooth hover:shadow-lifted space-y-4 card-hover"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="space-y-2 flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="font-bold text-lg">{goal.title}</h4>
                                  <Badge className={`${getCategoryColor(goal.category)} text-white`}>
                                    {getCategoryLabel(goal.category)}
                                  </Badge>
                                  {daysLeft !== null && (
                                    <Badge 
                                      variant={daysLeft <= 3 ? "destructive" : daysLeft <= 7 ? "default" : "outline"} 
                                      className="text-xs flex items-center gap-1"
                                    >
                                      <CalendarBlank size={12} weight="duotone" />
                                      {daysLeft > 0 ? `${daysLeft} dni` : 'Termin minął'}
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                  {goal.description}
                                </p>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => onDeleteGoal(goal.id)}
                                className="shrink-0 hover:bg-destructive/10 hover:text-destructive"
                              >
                                <Trash size={18} />
                              </Button>
                            </div>

                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground font-medium">Postęp realizacji</span>
                                <span className="font-bold text-primary">
                                  {goal.current} / {goal.target}
                                </span>
                              </div>
                              <div className="relative">
                                <Progress value={progress} className="h-3" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <span className="text-xs font-bold text-white drop-shadow-md">
                                    {Math.round(progress)}%
                                  </span>
                                </div>
                              </div>
                            </div>

                            {goal.reward && (
                              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20">
                                <Trophy size={18} weight="duotone" className="text-accent shrink-0" />
                                <span className="text-sm font-medium">Nagroda: {goal.reward}</span>
                              </div>
                            )}

                            {progress >= 100 && (
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                              >
                                <Button
                                  onClick={() => onCompleteGoal(goal.id)}
                                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg btn-scale"
                                  size="lg"
                                >
                                  <Check size={20} className="mr-2" weight="bold" />
                                  Odbierz nagrodę i zakończ cel
                                </Button>
                              </motion.div>
                            )}
                          </motion.div>
                        )
                      })}
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {completedGoals.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <Trophy size={20} weight="fill" className="text-green-500" />
                      Ukończone cele
                      <Badge className="bg-green-500 text-white ml-1">
                        {completedGoals.length}
                      </Badge>
                    </h3>
                  </div>
                  <div className="grid gap-3">
                    <AnimatePresence mode="popLayout">
                      {completedGoals.map((goal, index) => (
                        <motion.div
                          key={goal.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ delay: index * 0.03 }}
                          className="p-4 rounded-xl bg-gradient-to-r from-green-500/10 to-green-400/5 border-2 border-green-500/30 flex items-center justify-between hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-lg">
                              <Check size={20} weight="bold" className="text-white" />
                            </div>
                            <div>
                              <p className="font-bold">{goal.title}</p>
                              <p className="text-xs text-muted-foreground">
                                Ukończono {goal.target}/{goal.target} • {goal.completedAt ? new Date(goal.completedAt).toLocaleDateString('pl-PL') : 'Dzisiaj'}
                              </p>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => onDeleteGoal(goal.id)}
                            className="hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash size={16} />
                          </Button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Target size={20} weight="duotone" className="text-primary" />
              </div>
              Stwórz nowy cel
            </DialogTitle>
            <DialogDescription className="text-base">
              Ustaw osobisty cel i śledź swoje postępy. Możesz wybrać kategorię, określić cel liczbowy i dodać motywującą nagrodę.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-5 py-4">
            <div className="space-y-2">
              <Label htmlFor="goal-title" className="text-sm font-semibold">
                Tytuł celu <span className="text-destructive">*</span>
              </Label>
              <Input
                id="goal-title"
                value={newGoal.title}
                onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                placeholder="np. Weź udział w 10 wydarzeniach"
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="goal-description" className="text-sm font-semibold">
                Opis <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="goal-description"
                value={newGoal.description}
                onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                placeholder="Opisz swój cel i dlaczego jest dla Ciebie ważny..."
                rows={3}
                className="resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="goal-category" className="text-sm font-semibold">
                  Kategoria <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={newGoal.category}
                  onValueChange={(value: any) => setNewGoal({ ...newGoal, category: value })}
                >
                  <SelectTrigger id="goal-category" className="h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="events">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                        Wydarzenia
                      </div>
                    </SelectItem>
                    <SelectItem value="training">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-secondary"></div>
                        Treningi
                      </div>
                    </SelectItem>
                    <SelectItem value="social">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-accent"></div>
                        Społeczność
                      </div>
                    </SelectItem>
                    <SelectItem value="streak">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                        Seria
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal-target" className="text-sm font-semibold">
                  Cel liczbowy <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="goal-target"
                  type="number"
                  min="1"
                  value={newGoal.target}
                  onChange={(e) => setNewGoal({ ...newGoal, target: parseInt(e.target.value) || 1 })}
                  className="h-11"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="goal-reward" className="text-sm font-semibold flex items-center gap-2">
                <Trophy size={16} weight="duotone" className="text-accent" />
                Nagroda (opcjonalnie)
              </Label>
              <Input
                id="goal-reward"
                value={newGoal.reward}
                onChange={(e) => setNewGoal({ ...newGoal, reward: e.target.value })}
                placeholder="np. +100 energii, Odznaka Lidera"
                className="h-11"
              />
              <p className="text-xs text-muted-foreground">
                Określ nagrodę, którą otrzymasz po ukończeniu celu
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="goal-deadline" className="text-sm font-semibold flex items-center gap-2">
                <CalendarBlank size={16} weight="duotone" className="text-muted-foreground" />
                Termin (opcjonalnie)
              </Label>
              <Input
                id="goal-deadline"
                type="date"
                value={newGoal.deadline}
                onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="h-11"
              />
              <p className="text-xs text-muted-foreground">
                Ustaw termin, aby zwiększyć motywację
              </p>
            </div>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button 
              variant="outline" 
              onClick={() => setShowCreateDialog(false)}
              className="btn-scale"
            >
              Anuluj
            </Button>
            <Button 
              onClick={handleCreateGoal}
              className="btn-scale"
              disabled={!newGoal.title || !newGoal.description || !newGoal.target}
            >
              <Plus size={20} className="mr-2" weight="bold" />
              Stwórz cel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
