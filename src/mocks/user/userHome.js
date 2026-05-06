export const mockUserHomeData = {
    staffName: 'Nguyễn Văn An',
    shift: 'Ca sáng (07:00 - 15:00)',
    tables: [
        { id: 1, name: 'B01', status: 'free', seats: 4 },
        { id: 2, name: 'B02', status: 'free', seats: 2, },
        { id: 3, name: 'B03', status: 'free', seats: 6 },
        { id: 4, name: 'B04', status: 'free', seats: 4 },
        { id: 5, name: 'VIP1', status: 'free', seats: 8 },
        { id: 6, name: 'B05', status: 'reserved', seats: 4 },
    ],
    activeOrders: [
        // { id: 105, table: 'B02', items: 3, total: 520000, status: 'cooking' },
        // { id: 106, table: 'VIP1', items: 5, total: 1200000, status: 'cooking' },
    ]
};

//occupied: đang phụ vụ
//free: trống
//reserved: đã đặt trước