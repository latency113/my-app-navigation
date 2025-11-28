import { View, Text, Image, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native'
import React from 'react'

const ProfileScreen = () => {
    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

                <View className="bg-white px-5 pt-4 pb-6 shadow-sm">
                    <View className="flex-row items-center gap-4">
                        <View className="relative">
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop' }}
                                className="w-16 h-16 rounded-full border-2 border-orange-100"
                            />
                            <View className="absolute bottom-0 right-0 bg-white p-[2px]">
                                <View className="w-3 h-3 bg-green-500 rounded-full" />
                            </View>
                        </View>

                        <View className="flex-1">
                            <Text className="text-xl font-bold text-slate-800">Jane Doe</Text>
                            <View className="flex-row items-center mt-1">
                                <View className="bg-yellow-100 px-2 py-0.5 rounded-md">
                                    <Text className="text-yellow-600 text-[10px] font-bold">GOLD MEMBER</Text>
                                </View>
                                <Text className="text-gray-400 text-xs ml-2">Points: 1,250</Text>
                            </View>
                        </View>

                        <TouchableOpacity>
                            <Text className="text-xl"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-settings-icon lucide-settings"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" /></svg></Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View className="mx-4 mt-4 bg-white p-4 shadow-sm">
                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="text-base font-bold text-slate-800">My Orders</Text>
                        <TouchableOpacity>
                            <Text className="text-xs text-gray-400">View History ›</Text>
                        </TouchableOpacity>
                    </View>

                    <View className="flex-row justify-between px-2">
                        <TouchableOpacity className="items-center gap-1">
                            <View className="relative">
                                <Text className="text-2xl"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-box-icon lucide-box"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg></Text>
                                <View className="absolute -top-1 -right-1 bg-red-500 w-4 h-4 rounded-full items-center justify-center">
                                    <Text className="text-white text-[8px] font-bold">2</Text>
                                </View>
                            </View>
                            <Text className="text-xs text-gray-600">To Pay</Text>
                        </TouchableOpacity>

                        <TouchableOpacity className="items-center gap-1">
                            <Text className="text-2xl"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-store-icon lucide-store"><path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" /><path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" /><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" /></svg></Text>
                            <Text className="text-xs text-gray-600">To Ship</Text>
                        </TouchableOpacity>

                        <TouchableOpacity className="items-center gap-1">
                            <Text className="text-2xl"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-truck-icon lucide-truck"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></svg></Text>
                            <Text className="text-xs text-gray-600">To Receive</Text>
                        </TouchableOpacity>

                        <TouchableOpacity className="items-center gap-1">
                            <Text className="text-2xl"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg></Text>
                            <Text className="text-xs text-gray-600">Review</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View className="mx-4 mt-4">
                    <Text className="text-base font-bold text-slate-800 mb-2 ml-1">Default Shipping Address</Text>
                    <TouchableOpacity className="bg-white p-4 border border-orange-100 flex-row items-start gap-3 shadow-sm">
                        <View className="mt-1">
                            <Text className="text-lg"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pin-icon lucide-pin"><path d="M12 17v5" /><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" /></svg></Text>
                        </View>
                        <View className="flex-1">
                            <View className="flex-row items-center gap-2 mb-1">
                                <Text className="font-bold text-slate-700">Home</Text>
                                <View className="bg-gray-100 px-2 py-0.5 rounded">
                                    <Text className="text-[10px] text-gray-500">Default</Text>
                                </View>
                            </View>
                            <Text className="text-sm text-gray-600 leading-5">
                                99/88 Moo.4, Salaya Sub-district, Phutthamonthon District, Nakhon Pathom 73170
                            </Text>
                            <Text className="text-sm text-gray-600 mt-1">Tel: 089-999-9999</Text>
                        </View>
                        <View className="self-center">
                            <Text className="text-orange-500 font-bold text-sm">Edit</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default ProfileScreen