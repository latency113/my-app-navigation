import { View, Text, ScrollView, TouchableOpacity, Image, StatusBar } from 'react-native'
import React from 'react'
import { products } from '../data/products'

const HomeScreen = ({ navigation }: any) => {
  return (
    <View className='flex-1 bg-white'>
      <StatusBar barStyle='dark-content' />
      
      <ScrollView className='flex-1' showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className='px-5 pt-14 pb-6'>
          <Text className='text-3xl font-semibold text-gray-900'>ร้านค้า</Text>
          <Text className='text-gray-400 mt-1'>เลือกสินค้าที่คุณสนใจ</Text>
        </View>

        {/* Featured Banner */}
        <View className='px-5 mb-6'>
          <View className='bg-gray-50 rounded-2xl p-5'>
            <Text className='text-xs font-medium text-gray-400 uppercase tracking-wider'>
              แนะนำ
            </Text>
            <Text className='text-gray-900 font-semibold text-lg mt-1'>
              สินค้ามาใหม่ประจำสัปดาห์
            </Text>
          </View>                                                                                    
        </View>

        {/* Section Title */}
        <View className='px-5 mb-4'>
          <Text className='text-xs font-medium text-gray-400 uppercase tracking-wider'>
            สินค้าทั้งหมด
          </Text>
        </View>

        {/* Product Grid */}
        <View className='px-5 pb-8'>
          <View className='flex-row flex-wrap justify-between'>
            {products.map((p) => (
              <TouchableOpacity 
                key={p.id} 
                className='w-[48%] mb-5'
                activeOpacity={0.7}
                onPress={() => navigation.navigate('Detail', { product: p })}
              >
                {/* Image */}
                <View className='bg-gray-100 rounded-xl h-44 overflow-hidden mb-3'>
                  <Image 
                    source={{ uri: p.image }} 
                    className='w-full h-full'
                    resizeMode='cover' 
                  />
                </View>

                {/* Info */}
                <View>
                  <Text className='text-xs text-gray-400 uppercase tracking-wide'>
                    {p.category}
                  </Text>
                  <Text 
                    className='text-base font-medium text-gray-900 mt-0.5'
                    numberOfLines={1}
                  >
                    {p.name}
                  </Text>
                  <View className='flex-row items-center justify-between mt-1.5'>
                    <Text className='text-gray-900'>
                      ฿{p.price.toLocaleString()}
                    </Text>
                    <View className='flex-row items-center'>
                      <View className={`w-1.5 h-1.5 rounded-full mr-1 ${p.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
                      <Text className='text-xs text-gray-400'>
                        สินค้าคงเหลือ {p.stock} ชิ้น
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

export default HomeScreen