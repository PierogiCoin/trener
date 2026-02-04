import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { GroupChat as GroupChatType, GroupChatMessage, GroupChatMember, Friend } from '@/types'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { GroupChatList } from '@/components/GroupChatList'
import { GroupChat } from '@/components/GroupChat'
import { CreateGroupDialog } from '@/components/CreateGroupDialog'
import { toast } from 'sonner'

interface GroupChatsManagerProps {
  friends: Friend[]
  currentUserId: string
  currentUserName: string
  currentUserAvatar?: string
}

export function GroupChatsManager({
  friends,
  currentUserId,
  currentUserName,
  currentUserAvatar
}: GroupChatsManagerProps) {
  const [groupChats, setGroupChats] = useKV<GroupChatType[]>('group-chats', [])
  const [selectedChatId, setSelectedChatId] = useState<string>()
  const [showCreateDialog, setShowCreateDialog] = useState(false)

  const selectedChat = groupChats?.find(c => c.id === selectedChatId)

  const handleCreateGroup = (data: {
    name: string
    description?: string
    avatar?: string
    memberIds: string[]
    settings: {
      allowMemberInvites: boolean
      allowFileSharing: boolean
      allowImageSharing: boolean
    }
  }) => {
    const members: GroupChatMember[] = [
      {
        userId: currentUserId,
        name: currentUserName,
        avatar: currentUserAvatar,
        role: 'admin',
        joinedAt: new Date().toISOString(),
        isOnline: true
      },
      ...data.memberIds.map(userId => {
        const friend = friends.find(f => f.userId === userId)
        return {
          userId,
          name: friend?.name || 'Użytkownik',
          avatar: friend?.avatar,
          role: 'member' as const,
          joinedAt: new Date().toISOString(),
          isOnline: Math.random() > 0.5
        }
      })
    ]

    const systemMessage: GroupChatMessage = {
      id: `msg-${Date.now()}`,
      groupId: `group-${Date.now()}`,
      senderId: 'system',
      senderName: 'System',
      text: `${currentUserName} utworzył grupę`,
      timestamp: new Date().toISOString(),
      readBy: [],
      isSystemMessage: true
    }

    const newGroup: GroupChatType = {
      id: `group-${Date.now()}`,
      name: data.name,
      description: data.description,
      avatar: data.avatar,
      creatorId: currentUserId,
      creatorName: currentUserName,
      members,
      messages: [systemMessage],
      type: 'general',
      createdAt: new Date().toISOString(),
      lastActivity: new Date().toISOString(),
      settings: {
        allowMemberInvites: data.settings.allowMemberInvites,
        allowFileSharing: data.settings.allowFileSharing,
        allowImageSharing: data.settings.allowImageSharing,
        muteNotifications: false
      }
    }

    setGroupChats(current => [...(current || []), newGroup])
    setSelectedChatId(newGroup.id)
    setShowCreateDialog(false)
    toast.success('Grupa utworzona!', {
      description: `${data.name} - ${members.length} członków`
    })
  }

  const handleSendMessage = (
    groupId: string, 
    text?: string, 
    imageUrl?: string, 
    fileUrl?: string, 
    fileName?: string
  ) => {
    const newMessage: GroupChatMessage = {
      id: `msg-${Date.now()}`,
      groupId,
      senderId: currentUserId,
      senderName: currentUserName,
      senderAvatar: currentUserAvatar,
      text,
      imageUrl,
      fileUrl,
      fileName,
      timestamp: new Date().toISOString(),
      readBy: [currentUserId]
    }

    setGroupChats(current =>
      (current || []).map(chat => {
        if (chat.id === groupId) {
          return {
            ...chat,
            messages: [...chat.messages, newMessage],
            lastActivity: new Date().toISOString()
          }
        }
        return chat
      })
    )
  }

  const handleLeaveGroup = (groupId: string) => {
    setGroupChats(current => {
      const updatedChats = (current || []).map(chat => {
        if (chat.id === groupId) {
          const systemMessage: GroupChatMessage = {
            id: `msg-${Date.now()}`,
            groupId,
            senderId: 'system',
            senderName: 'System',
            text: `${currentUserName} opuścił grupę`,
            timestamp: new Date().toISOString(),
            readBy: [],
            isSystemMessage: true
          }

          return {
            ...chat,
            members: chat.members.filter(m => m.userId !== currentUserId),
            messages: [...chat.messages, systemMessage],
            lastActivity: new Date().toISOString()
          }
        }
        return chat
      })

      return updatedChats.filter(chat => 
        chat.members.some(m => m.userId === currentUserId)
      )
    })

    if (selectedChatId === groupId) {
      setSelectedChatId(undefined)
    }
  }

  const handleRemoveMember = (groupId: string, userId: string) => {
    const chat = groupChats?.find(c => c.id === groupId)
    const member = chat?.members.find(m => m.userId === userId)

    if (!member) return

    const systemMessage: GroupChatMessage = {
      id: `msg-${Date.now()}`,
      groupId,
      senderId: 'system',
      senderName: 'System',
      text: `${currentUserName} usunął ${member.name} z grupy`,
      timestamp: new Date().toISOString(),
      readBy: [],
      isSystemMessage: true
    }

    setGroupChats(current =>
      (current || []).map(chat => {
        if (chat.id === groupId) {
          return {
            ...chat,
            members: chat.members.filter(m => m.userId !== userId),
            messages: [...chat.messages, systemMessage],
            lastActivity: new Date().toISOString()
          }
        }
        return chat
      })
    )

    toast.success('Członek usunięty z grupy')
  }

  const handleAddMembers = (groupId: string, userIds: string[]) => {
    const newMembers: GroupChatMember[] = userIds.map(userId => {
      const friend = friends.find(f => f.userId === userId)
      return {
        userId,
        name: friend?.name || 'Użytkownik',
        avatar: friend?.avatar,
        role: 'member' as const,
        joinedAt: new Date().toISOString(),
        isOnline: Math.random() > 0.5
      }
    })

    const systemMessages: GroupChatMessage[] = newMembers.map(member => ({
      id: `msg-${Date.now()}-${member.userId}`,
      groupId,
      senderId: 'system',
      senderName: 'System',
      text: `${currentUserName} dodał ${member.name} do grupy`,
      timestamp: new Date().toISOString(),
      readBy: [],
      isSystemMessage: true
    }))

    setGroupChats(current =>
      (current || []).map(chat => {
        if (chat.id === groupId) {
          return {
            ...chat,
            members: [...chat.members, ...newMembers],
            messages: [...chat.messages, ...systemMessages],
            lastActivity: new Date().toISOString()
          }
        }
        return chat
      })
    )

    toast.success('Członkowie dodani do grupy')
  }

  const handleTogglePin = (groupId: string) => {
    setGroupChats(current =>
      (current || []).map(chat => {
        if (chat.id === groupId) {
          const isPinned = !chat.isPinned
          toast.success(isPinned ? 'Grupa przypięta' : 'Grupa odpięta')
          return { ...chat, isPinned }
        }
        return chat
      })
    )
  }

  const handleToggleMute = (groupId: string) => {
    setGroupChats(current =>
      (current || []).map(chat => {
        if (chat.id === groupId) {
          const isMuted = !chat.settings?.muteNotifications
          toast.success(isMuted ? 'Powiadomienia wyciszone' : 'Powiadomienia włączone')
          return {
            ...chat,
            settings: {
              ...chat.settings,
              muteNotifications: isMuted
            } as any
          }
        }
        return chat
      })
    )
  }

  const handleDeleteGroup = (groupId: string) => {
    setGroupChats(current => (current || []).filter(chat => chat.id !== groupId))
    if (selectedChatId === groupId) {
      setSelectedChatId(undefined)
    }
  }

  return (
    <div className="h-[calc(100vh-12rem)] grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className={selectedChat ? 'hidden lg:block' : 'block'}>
        <GroupChatList
          chats={groupChats || []}
          selectedChatId={selectedChatId}
          onSelectChat={setSelectedChatId}
          onCreateGroup={() => setShowCreateDialog(true)}
          className="h-full"
        />
      </div>

      <div className={`lg:col-span-2 ${selectedChat ? 'block' : 'hidden lg:block'}`}>
        {selectedChat ? (
          <GroupChat
            chat={selectedChat}
            currentUserId={currentUserId}
            currentUserName={currentUserName}
            onSendMessage={handleSendMessage}
            onLeaveGroup={handleLeaveGroup}
            onRemoveMember={handleRemoveMember}
            onAddMembers={handleAddMembers}
            onTogglePin={handleTogglePin}
            onToggleMute={handleToggleMute}
            onDeleteGroup={handleDeleteGroup}
            className="h-full"
          />
        ) : (
          <Card className="h-full flex items-center justify-center">
            <div className="text-center max-w-sm px-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="40"
                  height="40"
                  fill="currentColor"
                  viewBox="0 0 256 256"
                >
                  <path d="M136,120v48a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm36.84-5.16a8,8,0,0,0-11.32,11.32L172.69,137.37,161.52,148.54a8,8,0,0,0,11.32,11.32l16.68-16.68a8,8,0,0,0,0-11.32ZM88,120v48a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm144-32V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V88A16,16,0,0,1,40,72h80a8,8,0,0,0,0-16H40A32,32,0,0,0,8,88V200a32,32,0,0,0,32,32H216a32,32,0,0,0,32-32V88A8,8,0,0,0,232,88ZM96,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,0V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,0V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Wybierz lub utwórz grupę</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Grupowe czaty pozwalają rozmawiać z wieloma znajomymi jednocześnie
              </p>
              <Button onClick={() => setShowCreateDialog(true)}>
                Utwórz nową grupę
              </Button>
            </div>
          </Card>
        )}
      </div>

      <CreateGroupDialog
        isOpen={showCreateDialog}
        onClose={() => setShowCreateDialog(false)}
        onCreateGroup={handleCreateGroup}
        friends={friends}
        currentUserId={currentUserId}
      />
    </div>
  )
}
