import { mockMenuItems } from '../../mocks/user/menu';

export const fetchMenuItems = async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...mockMenuItems];
};