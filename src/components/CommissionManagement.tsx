import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { toast } from 'sonner'
import { CommissionSettings, PlatformCommission } from '@/types'
import { 
  CurrencyDollar, 
  TrendUp, 
  ShoppingBag, 
  VideoCamera, 
  Barbell,
  Article,
  Check,
  X,
  ArrowRight,
  Percent,
  Calendar,
  ChartBar,
  Trophy,
  Download
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface CommissionManagementProps {
  commissions: PlatformCommission[]
  settings: CommissionSettings
  onUpdateSettings: (settings: CommissionSettings) => void
  onExportReport: () => void
}

export function CommissionManagement({
  commissions,
  settings,
  onUpdateSettings,
  onExportReport
}: CommissionManagementProps) {
  const [showSettingsDialog, setShowSettingsDialog] = useState(false)
  const [editedSettings, setEditedSettings] = useState<CommissionSettings>(settings)
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed' | 'refunded'>('all')
  const [filterType, setFilterType] = useState<'all' | 'digital_product' | 'live_stream' | 'training_session'>('all')

  const totalCommissions = commissions
    .filter(c => c.status === 'completed')
    .reduce((sum, c) => sum + c.commissionAmount, 0)

  const pendingCommissions = commissions
    .filter(c => c.status === 'pending')
    .reduce((sum, c) => sum + c.commissionAmount, 0)

  const totalSales = commissions
    .filter(c => c.status === 'completed')
    .reduce((sum, c) => sum + c.saleAmount, 0)

  const commissionsByType = {
    digital_product: commissions
      .filter(c => c.productType === 'digital_product' && c.status === 'completed')
      .reduce((sum, c) => sum + c.commissionAmount, 0),
    live_stream: commissions
      .filter(c => c.productType === 'live_stream' && c.status === 'completed')
      .reduce((sum, c) => sum + c.commissionAmount, 0),
    training_session: commissions
      .filter(c => c.productType === 'training_session' && c.status === 'completed')
      .reduce((sum, c) => sum + c.commissionAmount, 0)
  }

  const topSellers = Object.values(
    commissions
      .filter(c => c.status === 'completed')
      .reduce((acc, c) => {
        if (!acc[c.sellerId]) {
          acc[c.sellerId] = {
            id: c.sellerId,
            name: c.sellerName,
            totalSales: 0,
            commission: 0,
            count: 0
          }
        }
        acc[c.sellerId].totalSales += c.saleAmount
        acc[c.sellerId].commission += c.commissionAmount
        acc[c.sellerId].count += 1
        return acc
      }, {} as Record<string, { id: string; name: string; totalSales: number; commission: number; count: number }>)
  ).sort((a, b) => b.commission - a.commission).slice(0, 5)

  const filteredCommissions = commissions
    .filter(c => filterStatus === 'all' || c.status === filterStatus)
    .filter(c => filterType === 'all' || c.productType === filterType)
    .sort((a, b) => new Date(b.purchasedAt).getTime() - new Date(a.purchasedAt).getTime())

  const handleSaveSettings = () => {
    if (editedSettings.digitalProductRate < 0 || editedSettings.digitalProductRate > 100) {
      toast.error('Stawka prowizji musi być między 0% a 100%')
      return
    }
    if (editedSettings.liveStreamRate < 0 || editedSettings.liveStreamRate > 100) {
      toast.error('Stawka prowizji musi być między 0% a 100%')
      return
    }
    if (editedSettings.trainingSessionRate < 0 || editedSettings.trainingSessionRate > 100) {
      toast.error('Stawka prowizji musi być między 0% a 100%')
      return
    }
    if (editedSettings.minimumPayout < 0) {
      toast.error('Minimalna wypłata musi być dodatnia')
      return
    }

    onUpdateSettings(editedSettings)
    setShowSettingsDialog(false)
    toast.success('Ustawienia prowizji zaktualizowane!')
  }

  const getProductTypeIcon = (type: string) => {
    switch (type) {
      case 'digital_product':
        return <Article size={16} weight="duotone" />
      case 'live_stream':
        return <VideoCamera size={16} weight="duotone" />
      case 'training_session':
        return <Barbell size={16} weight="duotone" />
      default:
        return <ShoppingBag size={16} weight="duotone" />
    }
  }

  const getProductTypeLabel = (type: string) => {
    switch (type) {
      case 'digital_product':
        return 'Produkt cyfrowy'
      case 'live_stream':
        return 'Transmisja live'
      case 'training_session':
        return 'Sesja treningowa'
      default:
        return type
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/10 text-green-600 border-green-500/20'
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20'
      case 'refunded':
        return 'bg-red-500/10 text-red-600 border-red-500/20'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Zrealizowana'
      case 'pending':
        return 'Oczekująca'
      case 'refunded':
        return 'Zwrócona'
      default:
        return status
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gradient">System Prowizji Platformy</h2>
          <p className="text-muted-foreground mt-1">Zarządzaj prowizjami od sprzedaży trenerów</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onExportReport} className="btn-scale">
            <Download size={18} className="mr-2" />
            Eksportuj raport
          </Button>
          <Button onClick={() => setShowSettingsDialog(true)} className="btn-scale">
            <Percent size={18} className="mr-2" />
            Ustawienia prowizji
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="luxury-card elevated-hover">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Łączne prowizje
                </CardTitle>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <CurrencyDollar size={20} weight="duotone" className="text-primary" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {totalCommissions.toFixed(2)} PLN
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Ze sprzedaży {commissions.filter(c => c.status === 'completed').length} transakcji
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="luxury-card elevated-hover">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Oczekujące prowizje
                </CardTitle>
                <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                  <Calendar size={20} weight="duotone" className="text-yellow-600" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">
                {pendingCommissions.toFixed(2)} PLN
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {commissions.filter(c => c.status === 'pending').length} oczekujących transakcji
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="luxury-card elevated-hover">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Całkowita sprzedaż
                </CardTitle>
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <TrendUp size={20} weight="duotone" className="text-secondary" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-secondary">
                {totalSales.toFixed(2)} PLN
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Łączna wartość sprzedaży
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="luxury-card elevated-hover">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Średnia prowizja
                </CardTitle>
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <ChartBar size={20} weight="duotone" className="text-accent" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">
                {totalSales > 0 ? ((totalCommissions / totalSales) * 100).toFixed(1) : 0}%
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Średnia stawka prowizji
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Historia prowizji</CardTitle>
                <CardDescription>Wszystkie transakcje generujące prowizje</CardDescription>
              </div>
              <div className="flex gap-2">
                <Select value={filterType} onValueChange={(value: any) => setFilterType(value)}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Wszystkie typy</SelectItem>
                    <SelectItem value="digital_product">Produkty cyfrowe</SelectItem>
                    <SelectItem value="live_stream">Transmisje</SelectItem>
                    <SelectItem value="training_session">Sesje</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={(value: any) => setFilterStatus(value)}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Wszystkie statusy</SelectItem>
                    <SelectItem value="completed">Zrealizowane</SelectItem>
                    <SelectItem value="pending">Oczekujące</SelectItem>
                    <SelectItem value="refunded">Zwrócone</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Data</TableHead>
                    <TableHead>Sprzedawca</TableHead>
                    <TableHead>Produkt</TableHead>
                    <TableHead>Typ</TableHead>
                    <TableHead className="text-right">Sprzedaż</TableHead>
                    <TableHead className="text-right">Prowizja</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCommissions.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                        Brak transakcji do wyświetlenia
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredCommissions.map((commission) => (
                      <TableRow key={commission.id} className="hover:bg-muted/50 transition-colors">
                        <TableCell className="font-medium">
                          {new Date(commission.purchasedAt).toLocaleDateString('pl-PL', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric'
                          })}
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{commission.sellerName}</div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-xs truncate" title={commission.productName}>
                            {commission.productName}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getProductTypeIcon(commission.productType)}
                            <span className="text-sm">{getProductTypeLabel(commission.productType)}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-semibold">
                          {commission.saleAmount.toFixed(2)} PLN
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="font-bold text-primary">
                            {commission.commissionAmount.toFixed(2)} PLN
                          </div>
                          <div className="text-xs text-muted-foreground">
                            ({commission.commissionRate}%)
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getStatusColor(commission.status)}>
                            {getStatusLabel(commission.status)}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <ChartBar size={20} weight="duotone" className="text-primary" />
                Prowizje według typu
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Article size={16} weight="duotone" className="text-primary" />
                    <span className="text-sm font-medium">Produkty cyfrowe</span>
                  </div>
                  <span className="text-sm font-bold text-primary">
                    {commissionsByType.digital_product.toFixed(2)} PLN
                  </span>
                </div>
                <Progress 
                  value={totalCommissions > 0 ? (commissionsByType.digital_product / totalCommissions) * 100 : 0} 
                  className="h-2"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <VideoCamera size={16} weight="duotone" className="text-secondary" />
                    <span className="text-sm font-medium">Transmisje live</span>
                  </div>
                  <span className="text-sm font-bold text-secondary">
                    {commissionsByType.live_stream.toFixed(2)} PLN
                  </span>
                </div>
                <Progress 
                  value={totalCommissions > 0 ? (commissionsByType.live_stream / totalCommissions) * 100 : 0} 
                  className="h-2"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Barbell size={16} weight="duotone" className="text-accent" />
                    <span className="text-sm font-medium">Sesje treningowe</span>
                  </div>
                  <span className="text-sm font-bold text-accent">
                    {commissionsByType.training_session.toFixed(2)} PLN
                  </span>
                </div>
                <Progress 
                  value={totalCommissions > 0 ? (commissionsByType.training_session / totalCommissions) * 100 : 0} 
                  className="h-2"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Trophy size={20} weight="duotone" className="text-primary" />
                Top 5 sprzedawców
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topSellers.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    Brak danych o sprzedawcach
                  </p>
                ) : (
                  topSellers.map((seller, index) => (
                    <div key={seller.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        index === 0 ? 'bg-yellow-500 text-white' :
                        index === 1 ? 'bg-gray-400 text-white' :
                        index === 2 ? 'bg-orange-600 text-white' :
                        'bg-primary/10 text-primary'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{seller.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {seller.count} {seller.count === 1 ? 'sprzedaż' : 'sprzedaży'}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-primary text-sm">
                          {seller.commission.toFixed(2)} PLN
                        </div>
                        <div className="text-xs text-muted-foreground">
                          prowizji
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <CardHeader>
              <CardTitle className="text-base">Aktualne stawki prowizji</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Produkty cyfrowe</span>
                <Badge variant="secondary" className="font-bold">
                  {settings.digitalProductRate}%
                </Badge>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm">Transmisje live</span>
                <Badge variant="secondary" className="font-bold">
                  {settings.liveStreamRate}%
                </Badge>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm">Sesje treningowe</span>
                <Badge variant="secondary" className="font-bold">
                  {settings.trainingSessionRate}%
                </Badge>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm">Minimalna wypłata</span>
                <Badge variant="secondary" className="font-bold">
                  {settings.minimumPayout} PLN
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={showSettingsDialog} onOpenChange={setShowSettingsDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl">Ustawienia prowizji platformy</DialogTitle>
            <DialogDescription>
              Ustaw stawki prowizji dla różnych typów transakcji
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-5 py-4">
            <div className="space-y-2">
              <Label htmlFor="digital-rate" className="text-sm font-semibold">
                Prowizja od produktów cyfrowych (%)
              </Label>
              <Input
                id="digital-rate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={editedSettings.digitalProductRate}
                onChange={(e) => setEditedSettings({
                  ...editedSettings,
                  digitalProductRate: parseFloat(e.target.value) || 0
                })}
                className="h-11"
              />
              <p className="text-xs text-muted-foreground">
                Procent od każdej sprzedaży produktu cyfrowego
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="stream-rate" className="text-sm font-semibold">
                Prowizja od transmisji live (%)
              </Label>
              <Input
                id="stream-rate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={editedSettings.liveStreamRate}
                onChange={(e) => setEditedSettings({
                  ...editedSettings,
                  liveStreamRate: parseFloat(e.target.value) || 0
                })}
                className="h-11"
              />
              <p className="text-xs text-muted-foreground">
                Procent od każdej sprzedaży transmisji live
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="session-rate" className="text-sm font-semibold">
                Prowizja od sesji treningowych (%)
              </Label>
              <Input
                id="session-rate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={editedSettings.trainingSessionRate}
                onChange={(e) => setEditedSettings({
                  ...editedSettings,
                  trainingSessionRate: parseFloat(e.target.value) || 0
                })}
                className="h-11"
              />
              <p className="text-xs text-muted-foreground">
                Procent od każdej rezerwacji sesji treningowej
              </p>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="min-payout" className="text-sm font-semibold">
                Minimalna kwota wypłaty (PLN)
              </Label>
              <Input
                id="min-payout"
                type="number"
                min="0"
                step="1"
                value={editedSettings.minimumPayout}
                onChange={(e) => setEditedSettings({
                  ...editedSettings,
                  minimumPayout: parseFloat(e.target.value) || 0
                })}
                className="h-11"
              />
              <p className="text-xs text-muted-foreground">
                Minimalna kwota do wypłaty dla trenerów
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="payout-schedule" className="text-sm font-semibold">
                Harmonogram wypłat
              </Label>
              <Select
                value={editedSettings.payoutSchedule}
                onValueChange={(value: 'weekly' | 'biweekly' | 'monthly') => 
                  setEditedSettings({ ...editedSettings, payoutSchedule: value })
                }
              >
                <SelectTrigger id="payout-schedule" className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Cotygodniowe</SelectItem>
                  <SelectItem value="biweekly">Co 2 tygodnie</SelectItem>
                  <SelectItem value="monthly">Miesięczne</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Częstotliwość wypłat dla trenerów
              </p>
            </div>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button 
              variant="outline" 
              onClick={() => {
                setEditedSettings(settings)
                setShowSettingsDialog(false)
              }}
              className="btn-scale"
            >
              Anuluj
            </Button>
            <Button onClick={handleSaveSettings} className="btn-scale">
              <Check size={18} className="mr-2" />
              Zapisz ustawienia
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
