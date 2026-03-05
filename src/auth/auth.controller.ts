import { Body, Controller, Post, UnauthorizedException } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { UsersService } from "../users/users.service";
import { LoginDto } from "./dto/login.dto";

@ApiTags('Auth')
@Controller('auth')
export class AuthController {

    constructor(private readonly usersService: UsersService) {}

    @Post('login')
    @ApiOperation({ summary: 'Login with username and password' })
    @ApiResponse({ status: 200, description: 'Login successful. Returns user info.' })
    @ApiResponse({ status: 401, description: 'Invalid credentials.' })
    async login(@Body() dto: LoginDto) {
        const user = await this.usersService.validateUser(dto.username, dto.password);
        if (!user) throw new UnauthorizedException('Invalid username or password');
        return { message: 'Login successful', user };
    }
}
